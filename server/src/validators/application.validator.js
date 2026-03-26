const { z } = require("zod");

const applicationSchema = z.object({
  childName: z.string().min(1, "Child name is required"),
  fatherName: z.string().min(1, "Father name is required"),
  motherName: z.string().min(1, "Mother name is required"),
  dateOfBirth: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: "Invalid date format",
  }),
  placeOfBirth: z.string().min(1, "Place of birth is required"),
  hospitalName: z.string().min(1, "Hospital name is required"),
  address: z.string().min(1, "Address is required"),
  status: z.enum(["pending", "approved", "rejected"]).default("pending"),
});

module.exports = { applicationSchema };
