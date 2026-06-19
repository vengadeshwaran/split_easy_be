const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Settlement = sequelize.define('Settlement', {
  id: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  expenseId: {
    type: DataTypes.STRING(50),
    allowNull: true,
  },
  payerId: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  payeeId: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  notes: {
    type: DataTypes.TEXT,
  },
  status: {
    type: DataTypes.ENUM('pending', 'partially_paid', 'paid', 'cancelled'),
    defaultValue: 'pending',
  },
  verifiedByPayee: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  tableName: 'settlements',
  timestamps: true,
  underscored: true,
});

module.exports = Settlement;
