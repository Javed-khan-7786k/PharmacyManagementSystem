import express from "express";
import { getByDate, saveAttendance, getUserAttendance } from "../controllers/attendanceController.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.use(auth); // Protect all attendance routes

router.get("/", getByDate);
router.get("/user/:type/:id", getUserAttendance);
router.post("/", saveAttendance);

export default router;
