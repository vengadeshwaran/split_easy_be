const PaymentRequest = require('../models/payment_request.model');

const toPlain = (req) => {
  const obj = req.toJSON();
  obj.amount = parseFloat(obj.amount);
  return obj;
};

const getRequests = async (req, res) => {
  try {
    const requests = await PaymentRequest.findAll({
      order: [['created_at', 'DESC']],
    });
    res.json(requests.map(toPlain));
  } catch (error) {
    console.error('getRequests error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const createRequest = async (req, res) => {
  try {
    const request = await PaymentRequest.create(req.body);
    res.status(201).json(toPlain(request));
  } catch (error) {
    console.error('createRequest error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

const updateRequest = async (req, res) => {
  try {
    const request = await PaymentRequest.findByPk(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found', status: false });
    await request.update(req.body);
    res.json(toPlain(request));
  } catch (error) {
    console.error('updateRequest error:', error);
    res.status(500).json({ message: 'Server error', status: false });
  }
};

module.exports = { getRequests, createRequest, updateRequest };
