const express = require('express');
const router = express.Router();
const { getExpenses, createExpense, updateExpense, deleteExpense } = require('../controllers/expense.controller');
const { verifyToken } = require('../middleware/auth.middleware');

router.get('/', verifyToken, getExpenses);
router.post('/', verifyToken, createExpense);
router.put('/:id', verifyToken, updateExpense);
router.delete('/:id', verifyToken, deleteExpense);

module.exports = router;
