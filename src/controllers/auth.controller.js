const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Op } = require('sequelize');
const User = require('../models/user.model');
const BlacklistedToken = require('../models/blacklisted_token.model');

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

const register = async (req, res) => {
  try {
    const { name, email, password, phone_number } = req.body;

    if (!name || !email || !password || !phone_number) {
      return res.status(400).json({ message: 'All fields are required', status: false });
    }

    const existing = await User.findOne({ where: { email: email.toLowerCase() } });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered', status: false });
    }

    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashed,
      phone_number: phone_number.trim(),
    });

    const token = generateToken(user.id);

    res.status(201).json({
      message: 'Registration successful',
      status: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone_number: user.phone_number,
        preferred_currency: user.preferred_currency,
        is_admin: user.is_admin,
        status: user.status,
        profile_photo_url: user.profile_photo_url,
        created_at: user.createdAt,
      },
    });
  } catch (error) {
    console.error('register error:', error);
    res.status(500).json({ message: 'Server error during registration', status: false });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required', status: false });
    }

    const user = await User.findOne({ where: { email: email.toLowerCase() } });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password', status: false });
    }

    if (user.status === 'suspended') {
      return res.status(403).json({ message: 'Your account has been suspended', status: false });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password', status: false });
    }

    const token = generateToken(user.id);

    res.status(200).json({
      message: 'Login successful',
      status: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone_number: user.phone_number,
        preferred_currency: user.preferred_currency,
        is_admin: user.is_admin,
        status: user.status,
        profile_photo_url: user.profile_photo_url,
        created_at: user.createdAt,
      },
    });
  } catch (error) {
    console.error('login error:', error);
    res.status(500).json({ message: 'Server error during login', status: false });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await User.findByPk(req.userId, {
      attributes: { exclude: ['password'] },
    });
    if (!user) return res.status(404).json({ message: 'User not found', status: false });
    res.status(200).json({ message: 'User fetched', status: true, user });
  } catch (error) {
    console.error('getMe error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const logout = async (req, res) => {
  try {
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.decode(token);

    // Store token in blacklist until it naturally expires
    await BlacklistedToken.create({
      token,
      expires_at: new Date(decoded.exp * 1000),
    });

    // Clean up already-expired blacklisted tokens (housekeeping)
    await BlacklistedToken.destroy({
      where: { expires_at: { [Op.lt]: new Date() } },
    });

    res.status(200).json({ message: 'Logged out successfully. Token invalidated.', status: true });
  } catch (error) {
    console.error('logout error:', error);
    res.status(500).json({ message: 'Logout failed', status: false });
  }
};

module.exports = { register, login, getMe, logout };
