/**
 * Patient Controller
 * ------------------
 * Handles all logic related to patients and their appointments.
 *
 * Functions:
 * - getAllPatients
 * - getPatientById
 * - getAppointments
 * - createAppointment
 * - updateAppointment
 * - deleteAppointment
 */

const { Patient, Appointment } = require("../models");

// ------------------ PATIENT CONTROLLERS ------------------

// ✅ Get all patients
exports.getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.findAll();
    res.status(200).json(patients);
  } catch (error) {
    console.error("Error fetching patients:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ Get a single patient by ID
exports.getPatientById = async (req, res) => {
  try {
    const { patientId } = req.params;
    const patient = await Patient.findByPk(patientId);

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.status(200).json(patient);
  } catch (error) {
    console.error("Error fetching patient:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// ------------------ APPOINTMENT CONTROLLERS ------------------

// ✅ Get all appointments for a given patient
exports.getAppointments = async (req, res) => {
  try {
    const { patientId } = req.params;

    const patient = await Patient.findByPk(patientId, {
      include: [{ model: Appointment, as: "appointments" }],
    });

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.status(200).json(patient.appointments);
  } catch (error) {
    console.error("Error fetching appointments:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ Create a new appointment for a patient
exports.createAppointment = async (req, res) => {
  try {
    const { patientId } = req.params;
    const { name, date, time, reason } = req.body;

    if (!name || !date || !time || !reason) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Check if patient exists
    const patient = await Patient.findByPk(patientId);
    if (!patient) {
      return res.status(404).json({ error: "Patient not found" });
    }

    const appointment = await Appointment.create({
      patientId,
      name,
      date,
      time,
      reason,
    });

    res.status(201).json({
      message: "Appointment created successfully",
      appointment,
    });
  } catch (error) {
    console.error("Error creating appointment:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ Update an existing appointment
exports.updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, date, time, reason } = req.body;

    const appointment = await Appointment.findByPk(id);
    if (!appointment) {
      return res.status(404).json({ error: "Appointment not found" });
    }

    await appointment.update({ name, date, time, reason });
    res.status(200).json({
      message: "Appointment updated successfully",
      appointment,
    });
  } catch (error) {
    console.error("Error updating appointment:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ Delete an appointment
exports.deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const appointment = await Appointment.findByPk(id);

    if (!appointment) {
      return res.status(404).json({ error: "Appointment not found" });
    }

    await appointment.destroy();
    res.status(200).json({ message: "Appointment deleted successfully" });
  } catch (error) {
    console.error("Error deleting appointment:", error);
    res.status(500).json({ error: "Server error" });
  }
};
