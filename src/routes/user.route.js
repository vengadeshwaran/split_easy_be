const express = require('express');
const router = express.Router();
const { getAllUsers, searchUsers, getMe, updateProfile } = require('../controllers/user.controller');
const { verifyToken } = require('../middleware/auth.middleware');

router.get('/', verifyToken, getAllUsers);
router.get('/search', verifyToken, searchUsers);
router.get('/me', verifyToken, getMe);
router.put('/me', verifyToken, updateProfile);

module.exports = router;
