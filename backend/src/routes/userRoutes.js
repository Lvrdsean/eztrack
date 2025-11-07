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


export default router;
