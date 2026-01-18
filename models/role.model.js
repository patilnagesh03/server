const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize.config");

const ROLE = sequelize.define(
  "ROLE",
  {
    role_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },

    role_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    created_timestamp: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "role",
    createdAt: false,
    updatedAt: false,
  }
);

module.exports = ROLE;
