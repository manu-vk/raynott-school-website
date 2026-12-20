const Admission = require("../models/Admission");
const crypto = require("crypto");

// SUBMIT ADMISSION
const submitAdmission = async (req, res) => {
  try {
    const {
      studentName,
      dateOfBirth,
      gender,
      classApplying,
      parentName,
      email,
      phone,
      address,
    } = req.body;

    const applicationNumber =
      `RAY${new Date().getFullYear()}${crypto.randomBytes(4).toString("hex").toUpperCase()}`;

    const admission = await Admission.create({
      user: req.userId,
      applicationNumber,
      studentName,
      dateOfBirth,
      gender,
      classApplying,
      parentName,
      email,
      phone,
      address,
    });

    res.status(201).json({
      message: "Admission submitted successfully",
      applicationNumber: admission.applicationNumber,
      admission,
    });
  } catch (error) {
    res.status(400).json({
      message: "Unable to submit admission",
    });
  }
};

// CHECK ADMISSION STATUS
const checkAdmissionStatus = async (req, res) => {
  try {
    const admission = await Admission.findOne({
      applicationNumber: req.params.applicationNumber.trim().toUpperCase(),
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
};

// GET LOGGED-IN PARENT'S APPLICATIONS
const getMyApplications = async (req, res) => {
  try {
    const admissions = await Admission.find({
      user: req.userId,
    })
      .select("applicationNumber studentName classApplying status createdAt")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Applications fetched successfully",
      admissions,
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch applications",
    });
  }
};

module.exports = {
  submitAdmission,
  checkAdmissionStatus,
  getMyApplications,
};