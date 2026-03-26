const sanitizeUser = (user) => {
  const { password, __v, ...sanitized } = user.toObject();
  return sanitized;
};

module.exports = { sanitizeUser };
