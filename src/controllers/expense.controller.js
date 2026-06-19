const Expense = require('../models/expense.model');

const toPlain = (expense) => {
  const obj = expense.toJSON();
  obj.amount = parseFloat(obj.amount);
  return obj;
};

const getExpenses = async (req, res) => {
  try {
    const where = req.query.groupId ? { groupId: req.query.groupId } : {};
    const expenses = await Expense.findAll({ where, order: [['created_at', 'DESC']] });
    res.json(expenses.map(toPlain));
  } catch (error) {
    console.error('getExpenses error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const createExpense = async (req, res) => {
  try {
    const expense = await Expense.create(req.body);
    res.status(201).json(toPlain(expense));
  } catch (error) {
    console.error('createExpense error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findByPk(req.params.id);
    if (!expense) return res.status(404).json({ message: 'Expense not found', status: false });
    await expense.update(req.body);
    res.json(toPlain(expense));
  } catch (error) {
    console.error('updateExpense error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findByPk(req.params.id);
    if (!expense) return res.status(404).json({ message: 'Expense not found', status: false });
    await expense.destroy();
    res.json({ success: true });
  } catch (error) {
    console.error('deleteExpense error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

module.exports = { getExpenses, createExpense, updateExpense, deleteExpense };
