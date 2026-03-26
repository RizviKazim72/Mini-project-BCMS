const applicationController = require("../controllers/application.controller");
const { applicationSchema } = require("../validators/application.validator");
const { protect } = require("../middlewares/auth.middleware");
const { validate } = require("../middlewares/validate.middleware");

const express = require("express");
const { authorize } = require("../middlewares/role.middleware");
const router = express.Router();

// create application
router.post(
  "/create",
  protect,
  validate(applicationSchema),
  applicationController.createApplication,
);

// get applications submitted by logged-in user
router.get(
    "/my-application",
    protect,
    applicationController.getMyApplications,
);

// get all applications (admin only)
router.get(
    "/all",
    protect,
    authorize("admin"),
    applicationController.getAllApplications,
);

// get application by ID (admin only)
router.get(
    "/:id",
    protect,
    authorize("admin"),
    applicationController.getApplicationById,
);

// update application status (admin only)
router.patch(
    "/:id/status",
    protect,
    authorize("admin"),
    applicationController.updateApplicationStatus,
);

module.exports = router;
