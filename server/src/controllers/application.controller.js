const applicationModel = require("../models/application.model");

// create application by logged in user
const createApplication = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized, user not found",
      });
    }

    // create application
    const application = await applicationModel.create({
      ...req.body,
      appliedBy: req.user._id,
    });

    // send response to client
    res.status(201).json({
      message: "Application created successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

// fetch application submitted by logged in user
const getMyApplications = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized, user not found",
      });
    }

    const application = await applicationModel.find({
      appliedBy: req.user._id,
    });

    res.status(200).json({
      message: "Applications fetched successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

// fetch all applications (admin only)
const getAllApplications = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized, user not found",
      });
    }

    const applications = await applicationModel
      .find()
      .populate("appliedBy", "name email");

    res.status(200).json({
      message: "Applications fetched successfully",
      applications,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

// fetch application  by id (admin only)
const getApplicationById = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized, user not found",
      });
    }

    const application = await applicationModel
      .findById(req.params.id)
      .populate("appliedBy", "name email role");

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }
    res.status(200).json({
      message: "Application fetched successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

// update application status (admin only)
const updateApplicationStatus = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized, user not found",
      });
    }

    const application = await applicationModel.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    application.status = req.body.status;
    await application.save();
    res.status(200).json({
      message: "Application status updated successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

// module exports
module.exports = {
  createApplication,
  getMyApplications,
  getAllApplications,
  getApplicationById,
  updateApplicationStatus,
};
