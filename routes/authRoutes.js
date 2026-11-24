import express from "express";
import { register, login, me, logOut } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", me);
router.post ("/logout", logOut);

export default router;
