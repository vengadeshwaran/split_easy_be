const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Expense = sequelize.define('Expense', {
  id: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  category: {
    type: DataTypes.STRING(100),
  },
  notes: {
    type: DataTypes.TEXT,
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  receiptUrl: {
    type: DataTypes.STRING(500),
  },
  paidById: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  groupId: {
    type: DataTypes.STRING(50),
    allowNull: true,
  },
  splitType: {
    type: DataTypes.ENUM('equal', 'percentage', 'shares', 'custom', 'unequal'),
    allowNull: false,
  },
  participantIds: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: [],
  },
  splitDetails: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: {},
  },
  settlementStatus: {
    type: DataTypes.ENUM('pending', 'partially_paid', 'paid', 'cancelled'),
    defaultValue: 'pending',
  },
}, {
  tableName: 'expenses',
  timestamps: true,
  underscored: true,
});

module.exports = Expense;
