
const express = require("express");
const router = express.Router();
const crypto = require("crypto");

const Admission = require("../models/Admission");

// Submit Admission
router.post("/", async (req, res) => {
  try {
    const applicationNumber =
      `RAY${new Date().getFullYear()}${crypto.randomBytes(4).toString("hex").toUpperCase()}`;

    const admission = await Admission.create({
      ...req.body,
      applicationNumber,
    });

    res.status(201).json({
      message: "Admission submitted successfully",
      applicationNumber: admission.applicationNumber,
      admission,
    });

  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// Check Admission Status
router.get("/status/:applicationNumber", async (req, res) => {
  try {
    const admission = await Admission.findOne({
      applicationNumber: req.params.applicationNumber.toUpperCase(),
    }).select("applicationNumber studentName classApplying status createdAt");

    if (!admission) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    res.status(200).json({
      message: "Application found",
      admission,
    });

  } catch (error) {
    res.status(500).json({
      message: "Something went wrong",
    });
  }
});

module.exports = router;
