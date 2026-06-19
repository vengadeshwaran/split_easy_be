const express = require('express');
const router = express.Router();
const { getSettlements, createSettlement, updateSettlement } = require('../controllers/settlement.controller');
const { verifyToken } = require('../middleware/auth.middleware');

router.get('/', verifyToken, getSettlements);
router.post('/', verifyToken, createSettlement);
router.put('/:id', verifyToken, updateSettlement);

module.exports = router;
