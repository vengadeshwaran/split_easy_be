const Contact = require('../models/contact.model');
const User = require('../models/user.model');
const { Op } = require('sequelize');

const normalizePhone = (phone) => phone.replace(/\D/g, '');

const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.findAll({
      where: { ownerId: req.userId },
      order: [['name', 'ASC']],
    });
    // Return id as string to match frontend DeviceContact interface
    const mapped = contacts.map(c => ({
      id: String(c.id),
      name: c.name,
      phoneNumber: c.phoneNumber,
      email: c.email,
      isRegistered: c.isRegistered,
    }));
    res.json(mapped);
  } catch (error) {
    console.error('getContacts error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const addContact = async (req, res) => {
  try {
    const { name, phoneNumber, email } = req.body;
    if (!phoneNumber) return res.status(400).json({ message: 'phoneNumber is required', status: false });

    // Check if already in contacts
    const existing = await Contact.findOne({
      where: {
        ownerId: req.userId,
        phoneNumber: { [Op.like]: `%${normalizePhone(phoneNumber).slice(-7)}%` },
      },
    });
    if (existing) {
      return res.status(409).json({ message: 'Contact already added', status: false });
    }

    // Find if phone matches a registered user
    const allUsers = await User.findAll({ where: { id: { [Op.ne]: req.userId } } });
    const matchedUser = allUsers.find(u =>
      normalizePhone(u.phone_number).slice(-7) === normalizePhone(phoneNumber).slice(-7)
    );

    const contact = await Contact.create({
      ownerId: req.userId,
      contactUserId: matchedUser ? matchedUser.id : null,
      name: matchedUser ? matchedUser.name : name,
      phoneNumber: matchedUser ? matchedUser.phone_number : phoneNumber,
      email: matchedUser ? matchedUser.email : (email || ''),
      isRegistered: !!matchedUser,
    });

    res.status(201).json({
      id: String(contact.id),
      name: contact.name,
      phoneNumber: contact.phoneNumber,
      email: contact.email,
      isRegistered: contact.isRegistered,
    });
  } catch (error) {
    console.error('addContact error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const removeContact = async (req, res) => {
  try {
    const contact = await Contact.findOne({
      where: { id: req.params.id, ownerId: req.userId },
    });
    if (!contact) return res.status(404).json({ message: 'Contact not found', status: false });
    await contact.destroy();
    res.json({ success: true });
  } catch (error) {
    console.error('removeContact error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

module.exports = { getContacts, addContact, removeContact };
