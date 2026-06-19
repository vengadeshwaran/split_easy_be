const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const BlacklistedToken = sequelize.define('BlacklistedToken', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  token: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  expires_at: {
    type: DataTypes.DATE,
    allowNull: false,
  },
}, {
  tableName: 'blacklisted_tokens',
  timestamps: true,
  underscored: true,
  updatedAt: false,
});

module.exports = BlacklistedToken;
