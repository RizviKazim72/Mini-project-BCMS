const { z } = require("zod");

const certificateStatusSchema = z.object({
  status: z.enum(["issued", "revoked"]),
});

module.exports = { certificateStatusSchema };