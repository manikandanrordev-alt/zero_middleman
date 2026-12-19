const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/env');
const { AppError } = require('../utils/errorHandler');

const SALT_ROUNDS = 10;

async function registerUser(payload) {
  const normalizedEmail = String(payload.email).trim().toLowerCase();

  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    throw new AppError('Email is already registered', 409);
  }

  // Prevent privilege escalation: only allow 'buyer' or 'seller' on public registration
  const assignedRole = payload.role === 'seller' ? 'seller' : 'buyer';

  const passwordHash = await bcrypt.hash(payload.password, SALT_ROUNDS);

  const user = await User.create({
    name: payload.name,
    email: normalizedEmail,
    phone: payload.phone || null,
    passwordHash,
    role: assignedRole,
    shopName: assignedRole === 'seller' ? payload.shopName || `${payload.name}'s Store` : null,
    isAdultDeclared: Boolean(payload.isAdultDeclared),
    dpdpConsent: Boolean(payload.dpdpConsent),
  });

  const token = signToken(user);
  return { user: user.toJSON(), token };
}

async function loginUser({ email, password }) {
  const normalizedEmail = String(email).trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail }).select('+passwordHash');

  if (!user || !user.isActive) {
    throw new AppError('Invalid email or password', 401);
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    throw new AppError('Invalid email or password', 401);
  }

  const token = signToken(user);
  return { user: user.toJSON(), token };
}

function signToken(user) {
  return jwt.sign(
    {
      sub: String(user._id),
      role: user.role,
      email: user.email,
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
}

module.exports = {
  registerUser,
  loginUser,
  signToken,
};
