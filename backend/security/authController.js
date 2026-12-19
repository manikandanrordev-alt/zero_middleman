const authService = require('./authService');

async function register(req, res, next) {
  try {
    const result = await authService.registerUser(req.body);
    res.status(201).json({
      success: true,
      ...result,
    });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const result = await authService.loginUser(req.body);
    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (err) {
    next(err);
  }
}

async function me(req, res) {
  res.status(200).json({
    success: true,
    user: req.user.toJSON(),
  });
}

module.exports = {
  register,
  login,
  me,
};
