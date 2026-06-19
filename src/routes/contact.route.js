const express = require('express');
const router = express.Router();
const { getContacts, addContact, removeContact } = require('../controllers/contact.controller');
const { verifyToken } = require('../middleware/auth.middleware');

router.get('/', verifyToken, getContacts);
router.post('/', verifyToken, addContact);
router.delete('/:id', verifyToken, removeContact);

module.exports = router;
