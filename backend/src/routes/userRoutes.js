import express from "express";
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
    const name = req.body.name;  // name sent from frontend

    // Use a database client (e.g., PostgreSQL) to find or create the user
    const client = await db.connect();
    try {
      // Check if a user with this Firebase UID already exists
      const result = await client.query('SELECT id FROM users WHERE firebase_uid = $1', [firebaseUid]);
      let userId;
      if (result.rowCount > 0) {
        // User already exists in our DB
        userId = result.rows[0].id;
      } else {
        // Create new user record in the database
        const insertResult = await client.query(
          `INSERT INTO users (firebase_uid, email, name, role) 
           VALUES ($1, $2, $3, $4) RETURNING id`,
          [firebaseUid, email, name || null, 'user']  // default role as 'user'
        );
        userId = insertResult.rows[0].id;
      }
      // Optionally, you might generate a session or JWT for your app here, but if you rely on Firebase ID tokens for auth, it may not be necessary.
      return res.status(200).json({ success: true, userId });
    } finally {
      client.release();
    }

  } catch (err) {
    console.error('Error in /api/signup:', err);
    return res.status(500).send('Internal Server Error');
  }
});


export default router;
