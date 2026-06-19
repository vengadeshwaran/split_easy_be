const express = require('express');
const router = express.Router();
const { getGroups, createGroup, updateGroup, deleteGroup, leaveGroup } = require('../controllers/group.controller');
const { verifyToken } = require('../middleware/auth.middleware');

router.get('/', verifyToken, getGroups);
router.post('/', verifyToken, createGroup);
router.put('/:id', verifyToken, updateGroup);
router.delete('/:id', verifyToken, deleteGroup);
router.post('/:id/leave', verifyToken, leaveGroup);

module.exports = router;
