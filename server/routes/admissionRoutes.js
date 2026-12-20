const express = require("express");
const router = express.Router();

const {
  submitAdmission,
  checkAdmissionStatus,
  getMyApplications,
} = require("../controllers/admissionController");

const authMiddleware = require("../middleware/authMiddleware");

// Submit Admission
router.post("/", authMiddleware, submitAdmission);

// Check Admission Status
router.get("/status/:applicationNumber", checkAdmissionStatus);

// My Applications
router.get("/my-applications", authMiddleware, getMyApplications);

module.exports = router;