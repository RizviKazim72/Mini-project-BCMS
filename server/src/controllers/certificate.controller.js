const certificateModel = require("../models/certificate.model");
const applicationModel = require("../models/application.model");
const { uniqueCertificate } = require("../utils/uniqueCertificate");

const createCertificate = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized, user not found",
      });
    }

    const application = await applicationModel.findById(req.params.applicationId);

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    if (application.status !== "approved") {
      return res.status(400).json({
        message: "Certificate can only be created for approved applications",
      });
    }

    // if certificate already exists for this application, return it
    const existingCertificate = await certificateModel.findOne({
      applicationId: application._id,
    });

    if (existingCertificate) {
      return res.status(200).json({
        message: "Certificate already exists for this application",
        certificate: existingCertificate,
      });
    }

    const certificate = await certificateModel.create({
      certificateNumber: uniqueCertificate(),
      applicationId: application._id,
      issuedTo: application.appliedBy,
      issuedBy: req.user._id,
      childName: application.childName,
      fatherName: application.fatherName,
      motherName: application.motherName,
      dateOfBirth: application.dateOfBirth,
      placeOfBirth: application.placeOfBirth,
    });

    res.status(201).json({
      message: "Certificate created successfully",
      certificate,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getMyCertificates = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized, user not found",
      });
    }

    const certificates = await certificateModel
      .find({ issuedTo: req.user._id })
      .populate("issuedBy", "name email")
      .populate("applicationId");

    res.status(200).json({
      message: "Certificates fetched successfully",
      certificates,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getAllCertificates = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized, user not found",
      });
    }

    const certificates = await certificateModel
      .find()
      .populate("issuedTo", "name email role")
      .populate("issuedBy", "name email role")
      .populate("applicationId");

    res.status(200).json({
      message: "Certificates fetched successfully",
      certificates,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getCertificateById = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized, user not found",
      });
    }

    const certificate = await certificateModel
      .findById(req.params.id)
      .populate("issuedTo", "name email role")
      .populate("issuedBy", "name email role")
      .populate("applicationId");

    if (!certificate) {
      return res.status(404).json({
        message: "Certificate not found",
      });
    }

    res.status(200).json({
      message: "Certificate fetched successfully",
      certificate,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const updateCertificateStatus = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized, user not found",
      });
    }

    const certificate = await certificateModel.findById(req.params.id);

    if (!certificate) {
      return res.status(404).json({
        message: "Certificate not found",
      });
    }

    certificate.status = req.body.status;
    await certificate.save();

    res.status(200).json({
      message: "Certificate status updated successfully",
      certificate,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const verifyCertificate = async (req, res) => {
  try {
    const certificate = await certificateModel
      .findOne({ certificateNumber: req.params.certificateNumber })
      .populate("issuedTo", "name email")
      .populate("issuedBy", "name email")
      .populate("applicationId", "childName dateOfBirth placeOfBirth");

    if (!certificate) {
      return res.status(404).json({
        message: "Certificate not found",
      });
    }

    if (certificate.status === "revoked") {
      return res.status(400).json({
        message: "Certificate has been revoked",
        certificate,
      });
    }

    res.status(200).json({
      message: "Certificate verified successfully",
      certificate,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = {
  createCertificate,
  getMyCertificates,
  getAllCertificates,
  getCertificateById,
  updateCertificateStatus,
  verifyCertificate,
};
