// src/routes/patientRoutes.js
const express = require("express");
const router = express.Router();
const patientController = require("../controllers/patientController");

// ✅ Fetch all appointments for a given patient
router.get("/:patientId/appointments", patientController.getAppointments);

// ✅ Create a new appointment for a given patient
router.post("/:patientId/appointments", patientController.createAppointment);

module.exports = router;
