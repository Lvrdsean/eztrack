import express from "express";
import { getUsers, createUser } from "../controllers/UserController.js";
import { verifyFirebaseToken } from "../middleware/verifyFirebaseToken.js";

const router = express.Router();
router.get("/", getUsers);
router.post("/", createUser);

router.get("/profile", verifyFirebaseToken, (req, res) => {
  res.json({
    message: "✅ Token verified successfully!",
    user: req.user,
  });
});

export default router;
