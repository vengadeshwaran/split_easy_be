const User = require('../models/user.model');
const { Op } = require('sequelize');

const toPublic = (u) => ({
  id: String(u.id),
  name: u.name,
  email: u.email,
  phoneNumber: u.phone_number,
  profilePhotoUrl: u.profile_photo_url || '',
  preferredCurrency: u.preferred_currency,
  isAdmin: u.is_admin,
  status: u.status,
  notification_push: u.notification_push,
  notification_email: u.notification_email,
  createdAt: u.createdAt,
});

const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      where: {
        id: { [Op.ne]: req.userId },
        status: 'active',
      },
      attributes: ['id', 'name', 'email', 'phone_number', 'profile_photo_url', 'preferred_currency', 'is_admin', 'status'],
      order: [['name', 'ASC']],
    });
    res.json(users.map(toPublic));
  } catch (error) {
    console.error('getAllUsers error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const searchUsers = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.length < 3) return res.json([]);

    const users = await User.findAll({
      where: {
        id: { [Op.ne]: req.userId },
        status: 'active',
        [Op.or]: [
          { name: { [Op.like]: `%${q}%` } },
          { phone_number: { [Op.like]: `%${q}%` } },
          { email: { [Op.like]: `%${q}%` } },
        ],
      },
      attributes: ['id', 'name', 'email', 'phone_number', 'profile_photo_url', 'preferred_currency', 'is_admin', 'status'],
      limit: 20,
    });

    res.json(users.map(toPublic));
  } catch (error) {
    console.error('searchUsers error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await User.findByPk(req.userId, {
      attributes: { exclude: ['password'] },
    });
    if (!user) return res.status(404).json({ message: 'User not found', status: false });
    res.json(toPublic(user));
  } catch (error) {
    console.error('getMe error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const updateProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.userId);
    if (!user) return res.status(404).json({ message: 'User not found', status: false });

    const {
      name, email, phoneNumber, profilePhotoUrl,
      preferredCurrency, notification_push, notification_email,
    } = req.body;

    await user.update({
      ...(name !== undefined && { name }),
      ...(email !== undefined && { email }),
      ...(phoneNumber !== undefined && { phone_number: phoneNumber }),
      ...(profilePhotoUrl !== undefined && { profile_photo_url: profilePhotoUrl }),
      ...(preferredCurrency !== undefined && { preferred_currency: preferredCurrency }),
      ...(notification_push !== undefined && { notification_push }),
      ...(notification_email !== undefined && { notification_email }),
    });

    res.json({ message: 'Profile updated', status: true, user: toPublic(user) });
  } catch (error) {
    console.error('updateProfile error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

module.exports = { getAllUsers, searchUsers, getMe, updateProfile };
