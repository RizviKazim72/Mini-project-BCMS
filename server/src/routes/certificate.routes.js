const certificateController = require("../controllers/certificate.controller");
const { protect } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");
const { validate } = require("../middlewares/validate.middleware");
const { certificateStatusSchema } = require("../validators/certificate.validator");

const express = require("express");
const router = express.Router();

// create certificate for approved application (admin only)
router.post(
  "/create/:applicationId",
  protect,
  authorize("admin"),
  certificateController.createCertificate,
);

// get own certificates (citizen)
router.get("/my", protect, certificateController.getMyCertificates);

// get all certificates (admin only)
router.get(
  "/all",
  protect,
  authorize("admin"),
  certificateController.getAllCertificates,
);

// get certificate by ID (admin only)
router.get(
  "/:id",
  protect,
  authorize("admin"),
  certificateController.getCertificateById,
);

// update certificate status (admin only)
router.patch(
  "/:id/status",
  protect,
  authorize("admin"),
  validate(certificateStatusSchema),
  certificateController.updateCertificateStatus,
);

// verify certificate by certificate number (public)
router.get(
  "/verify/:certificateNumber",
  certificateController.verifyCertificate,
);

module.exports = router;
