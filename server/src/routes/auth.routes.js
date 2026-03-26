const authController = require('../controllers/auth.controller');
const { registerSchema, loginSchema } = require('../validators/user.validator');
const { validate } = require('../middlewares/validate.middleware');
const { protect } = require('../middlewares/auth.middleware');

const express = require('express');
const router = express.Router();

router.post('/register', validate(registerSchema), authController.registerUser);
router.post('/login', validate(loginSchema), authController.loginUser);
router.get('/me', protect, authController.currentUser);
router.put('/update-industry', protect, authController.updateIndustry);
router.post('/logout', protect, authController.logOutUser);

module.exports = router;

