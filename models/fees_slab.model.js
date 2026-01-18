const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize.config");

const FEES_SLAB = sequelize.define(
  "FEES_SLAB",
  {
    fees_slab_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },

    fees_slab_amt: {
      type: DataTypes.DECIMAL(10,2),
      allowNull: false,
    },

    created_timestamp: {
      type: DataTypes.DATE, // maps to TIMESTAMP WITH TIME ZONE
      allowNull: true,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "fees_slab",
    createdAt: false,
    updatedAt: false,
  }
);

module.exports = FEES_SLAB;
