const Settlement = require('../models/settlement.model');

const toPlain = (settlement) => {
  const obj = settlement.toJSON();
  obj.amount = parseFloat(obj.amount);
  return obj;
};

const getSettlements = async (req, res) => {
  try {
    const where = req.query.expenseId ? { expenseId: req.query.expenseId } : {};
    const settlements = await Settlement.findAll({ where, order: [['created_at', 'DESC']] });
    res.json(settlements.map(toPlain));
  } catch (error) {
    console.error('getSettlements error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const createSettlement = async (req, res) => {
  try {
    const settlement = await Settlement.create(req.body);
    res.status(201).json(toPlain(settlement));
  } catch (error) {
    console.error('createSettlement error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const updateSettlement = async (req, res) => {
  try {
    const settlement = await Settlement.findByPk(req.params.id);
    if (!settlement) return res.status(404).json({ message: 'Settlement not found', status: false });
    await settlement.update(req.body);
    res.json(toPlain(settlement));
  } catch (error) {
    console.error('updateSettlement error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

module.exports = { getSettlements, createSettlement, updateSettlement };
