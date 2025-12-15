import express from "express";
import pool from "../config/db.js";
import admin from "../config/firebaseAdmin.js"; 
import { getUsers, createUser } from "../controllers/UserController.js";
import { authenticateToken } from "../middleware/authenticateToken.js";
import { getUserIdByFirebaseUid } from "../services/UserService.js";

const router = express.Router();
router.get("/", getUsers);
router.post("/", createUser);

router.get("/profile", authenticateToken, (req, res) => {
  res.json({
    message: "Token verified successfully!",
    user: req.user,
  });
});

router.get("/api/users/data/profile", authenticateToken, async (req, res) => {

  req.user = decoded; // decoded.uid should exist
  next();

  const firebaseUid = req.user.uid; // UID from Firebase token (set in middleware)
  try {
    const userProfile = await getUserProfile(firebaseUid);
    return res.json(userProfile);
  } catch (err) {
    console.error('Error fetching user profile:', err);
    res.status(500).send('Server error');
  } 

});

router.get('/api/users/profile', authenticateToken, async (req, res) => {
  try {
    const firebaseUid = req.user.uid;        // UID from Firebase token (set in middleware)
    const email = req.user.email;           // Email from token
    // Find existing user or create if it's first login
    const userRecord = await findOrCreateUser(firebaseUid, email);
    return res.json(userRecord);
  } catch (err) {
    console.error('Error fetching user profile:', err);
    res.status(500).send('Server error');
  }
});

router.post('/signup', async (req, res) => {
  try {
    // Get ID token from Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).send('No token provided');
    }
    const idToken = authHeader.split('Bearer ')[1];

    // Verify the token via Firebase Admin SDK
    const decoded = await admin.auth().verifyIdToken(idToken);
    
    // Token is valid and not expired if we got here:contentReference[oaicite:6]{index=6}. `decoded` contains the user's uid and info.
    const firebaseUid = decoded.uid;
    const email = decoded.email;

    // Values sent by frontend during signup
    const {
      firstName: first_name,
      lastName: last_name,
      position,
      phoneNumber: phone_number,
      profilePicture: profile_picture, // optional: can be URL or local path
      resume           // optional: can be URL or local path
    } = req.body;

    // Use a database client (e.g., PostgreSQL) to find or create the user
    const client = await pool.connect();
    try {
      // Check if a user with this Firebase UID already exists
      const result = await client.query('SELECT id FROM users WHERE firebase_uid = $1', [firebaseUid]);
      let userId;
      if (result.rowCount > 0) {
        // User already exists in our DB
        userId = result.rows[0].id;
      } else {
        // Create new user record in the database
        const insertQuery = `
          INSERT INTO users (
            firebase_uid, email, first_name, last_name,
            position, phone_number
          ) 
          VALUES ($1, $2, $3, $4, $5, $6)
          ON CONFLICT (email) DO NOTHING 
          RETURNING id, firebase_uid, email, first_name, last_name;
        `;
        const values = [
          firebaseUid,
          email,
          first_name,
          last_name,
          position,
          phone_number,
          // profile_picture || null,
          // resume || null
        ];

        const insertResult = await client.query(insertQuery, values);
        userId = insertResult.rows[0].id;
        if (result.rows.length > 0) {
          // Insert successful – new user created
          const newUser = result.rows[0];
          return res.status(201).json({ user: newUser });
        } else {
          // No rows inserted, meaning the email already existed (conflict occurred)
          // You can decide to fetch the existing user or simply inform the client.
          return res.status(200).json({ message: "User already exists", email: email });
        }
      }
      // Optionally, you might generate a session or JWT for your app here, but if you rely on Firebase ID tokens for auth, it may not be necessary.
      // return res.status(200).json({ success: true, userId });
    } finally {
      client.release();
    }

  } catch (err) {
    console.error('Error in /api/signup:', err);
    // Check for unique violation error code (23505 is unique_violation in Postgres)
    if (err.code === '23505') {
      // Handle duplicate key error (just in case we didn't use ON CONFLICT or a different unique constraint fired)
      return res.status(409).json({ error: "Email already registered" });
    }
    return res.status(500).send('Internal Server Error');
  }

});

router.get("/picture", authenticateToken, async (req, res) => {
  try {
    console.log("[GET /profile/picture] hit");

    const firebaseUid = req.user?.uid;
    if (!firebaseUid) {
      return res.status(401).json({ error: "Missing Firebase uid on req.user" });
    }

    const { rows } = await pool.query(
      `SELECT profile_picture, profile_picture_mime
       FROM users
       WHERE firebase_uid = $1
       LIMIT 1`,
      [firebaseUid]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        error: "User not found in users table for firebase_uid",
        firebaseUid,
      });
    }

    const pic = rows[0].profile_picture;
    if (!pic) {
      return res.status(404).json({ error: "No profile picture set" });
    }

    res.setHeader("Content-Type", rows[0].profile_picture_mime || "image/jpeg");
    return res.send(pic); 
  } catch (err) {
    console.error("[GET /profile/picture] ERROR:", err);
    return res.status(500).json({
      error: "Server error",
      message: err?.message,
      code: err?.code,
    });
  }
});

router.put("/picture", authenticateToken, async (req, res) => {
  try {
    console.log("[PUT /profile/picture] hit");

    const firebaseUid = req.user?.uid; // <-- Firebase UID from token
    if (!firebaseUid) {
      return res.status(401).json({ error: "Missing Firebase uid on req.user" });
    }

    const { imageBase64, mimeType } = req.body || {};
    if (!imageBase64) {
      return res.status(400).json({ error: "Missing imageBase64" });
    }

    const buffer = Buffer.from(imageBase64, "base64");

    const result = await pool.query(
      `UPDATE users
       SET profile_picture = $1,
           profile_picture_mime = $2
       WHERE firebase_uid = $3`,
      [buffer, mimeType || "image/jpeg", firebaseUid]
    );

    // If 0 rows updated, the Neon user row does not exist for this firebase_uid
    if (result.rowCount === 0) {
      return res.status(404).json({
        error: "User not found in users table for firebase_uid",
        firebaseUid,
      });
    }

    return res.sendStatus(204);
  } catch (err) {
    console.error("[PUT /profile/picture] ERROR:", err);
    return res.status(500).json({
      error: "Server error",
      message: err?.message,
      code: err?.code,
    });
  }
});

router.get("/credentials", authenticateToken, async (req, res) => {
  try {
    const firebaseUid = req.user?.uid;
    if (!firebaseUid) return res.status(401).json({ error: "Missing Firebase uid" });

    const userId = await getUserIdByFirebaseUid(pool, firebaseUid);
    if (!userId) {
      return res.status(404).json({ error: "User not found in Neon for firebase_uid", firebaseUid });
    }

    const { rows } = await pool.query(
      `SELECT id,
              company_credentials,
              username_credentials,
              password_credentials,
              login_link
       FROM credentials
       WHERE user_id = $1
       ORDER BY id DESC`,
      [userId]
    );

    return res.json(rows);
  } catch (err) {
    console.error("[GET /credentials] ERROR:", err);
    return res.status(500).json({ error: "Server error", message: err?.message });
  }
});

router.post("/credentials", authenticateToken, async (req, res) => {
  try {
    const firebaseUid = req.user?.uid;
    if (!firebaseUid) return res.status(401).json({ error: "Missing Firebase uid" });

    const { companyName, username, password, loginLink } = req.body || {};
    if (!companyName || !username || !password) {
      return res.status(400).json({ error: "companyName, username, and password are required" });
    }

    const userId = await getUserIdByFirebaseUid(pool, firebaseUid);
    if (!userId) {
      return res.status(404).json({ error: "User not found in Neon for firebase_uid", firebaseUid });
    }

    const { rows } = await pool.query(
      `INSERT INTO credentials (
         user_id, company_credentials, username_credentials, password_credentials, login_link
       )
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, company_credentials, username_credentials, password_credentials, login_link`,
      [userId, companyName, username, password, loginLink ?? null]
    );

    return res.status(201).json(rows[0]);
  } catch (err) {
    console.error("[POST /credentials] ERROR:", err);
    return res.status(500).json({ error: "Server error", message: err?.message });
  }
});

router.put("/resumes", authenticateToken, async (req, res) => {
  try {
    const firebaseUid = req.user?.uid;
    if (!firebaseUid) return res.status(401).json({ error: "Missing uid" });

    const userId = await getUserIdByFirebaseUid(pool, firebaseUid);
    if (!userId) return res.status(404).json({ error: "User not found" });

    const { fileBase64, filename, mimeType } = req.body;
    if (!fileBase64) return res.status(400).json({ error: "Missing fileBase64" });

    const buffer = Buffer.from(fileBase64, "base64");

    const { rows } = await pool.query(
      `INSERT INTO resumes (user_id, resume_name, resume_bytes, resume_mime)
       VALUES ($1, $2, $3, $4)
       RETURNING id, resume_name, date`,
      [userId, filename, buffer, mimeType || "application/pdf"]
    );

    const resumeId = rows[0].id;

    await pool.query(
      `UPDATE resumes SET resume_link = $1 WHERE id = $2`,
      [`/resumes/${resumeId}/file`, resumeId]
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("[PUT /resumes]", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/resumes", authenticateToken, async (req, res) => {
  const firebaseUid = req.user?.uid;
  const userId = await getUserIdByFirebaseUid(pool, firebaseUid);

  const { rows } = await pool.query(
    `SELECT id, resume_name, resume_link, date
     FROM resumes
     WHERE user_id = $1
     ORDER BY date DESC`,
    [userId]
  );

  res.json(rows);
});

router.get("/resumes/:id/file", authenticateToken, async (req, res) => {
  const firebaseUid = req.user?.uid;
  const userId = await getUserIdByFirebaseUid(pool, firebaseUid);

  const resumeId = Number(req.params.id);

  const { rows } = await pool.query(
    `SELECT resume_bytes, resume_mime, resume_name
     FROM resumes
     WHERE id = $1 AND user_id = $2`,
    [resumeId, userId]
  );

  if (!rows.length) return res.sendStatus(404);

  res.setHeader("Content-Type", rows[0].resume_mime || "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `inline; filename="${rows[0].resume_name}"`
  );

  res.send(rows[0].resume_bytes);
});

export default router;
