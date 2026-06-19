const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const PaymentRequest = sequelize.define('PaymentRequest', {
  id: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  requesterId: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  targetUserId: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  message: {
    type: DataTypes.TEXT,
    defaultValue: '',
  },
  status: {
    type: DataTypes.ENUM('pending', 'paid', 'declined'),
    defaultValue: 'pending',
  },
}, {
  tableName: 'payment_requests',
  timestamps: true,
  underscored: true,
});

module.exports = PaymentRequest;
