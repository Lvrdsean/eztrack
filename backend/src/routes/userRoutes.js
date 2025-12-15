import express from "express";
import pool from "../config/db.js";
import admin from "../config/firebaseAdmin.js"; 
import { getUsers, createUser } from "../controllers/UserController.js";
import { authenticateToken } from "../middleware/authenticateToken.js";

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

router.get("/profile/picture", authenticateToken, async (req, res) => {
  try {
    const uid = req.user?.uid;
    if (!uid) return res.status(401).json({ error: "Missing uid" });

    const { rows } = await pool.query(
      `SELECT profile_picture, profile_picture_mime
       FROM users
       WHERE uid = $1
       LIMIT 1`,
      [uid]
    );

    const row = rows[0];
    if (!row || !row.profile_picture) return res.status(404).end();

    res.setHeader("Content-Type", row.profile_picture_mime || "image/jpeg");
    return res.send(row.profile_picture); // Buffer
  } catch (err) {
    console.error("GET /profile/picture error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});


export default router;
