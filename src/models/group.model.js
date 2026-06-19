const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Group = sequelize.define('Group', {
  id: {
    type: DataTypes.STRING(50),
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  profileImageUrl: {
    type: DataTypes.STRING(500),
  },
  type: {
    type: DataTypes.ENUM('friends', 'family', 'office', 'trip', 'roommates'),
    allowNull: false,
  },
  adminIds: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: [],
  },
  memberIds: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: [],
  },
}, {
  tableName: 'groups',
  timestamps: true,
  underscored: true,
});

module.exports = Group;
