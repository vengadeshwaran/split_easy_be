const express = require('express');
const router = express.Router();
const { getRequests, createRequest, updateRequest } = require('../controllers/payment_request.controller');
const { verifyToken } = require('../middleware/auth.middleware');

router.get('/', verifyToken, getRequests);
router.post('/', verifyToken, createRequest);
router.put('/:id', verifyToken, updateRequest);

module.exports = router;
