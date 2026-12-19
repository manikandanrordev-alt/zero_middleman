const express = require('express');
const authController = require('../security/authController');
const { authenticate } = require('../middleware/authMiddleware');
const { validateBody, registerSchema, loginSchema } = require('../middleware/validationMiddleware');

const router = express.Router();

router.post('/register', validateBody(registerSchema), authController.register);
router.post('/login', validateBody(loginSchema), authController.login);
router.get('/me', authenticate, authController.me);

module.exports = router;
