const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize.config");

const FEES_MANAGEMENT = sequelize.define(
  "FEES_MANAGEMENT",
  {
    fee_payment_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },

    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "demo_users", // parent table
        key: "user_id",
      },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
    },

    fees_slab_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "fees_slab", // master table
        key: "fees_slab_id",
      },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
    },

    fee_concession: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },

    amount_after_concession: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },

    amount_paid: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },

    amount_pending: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },

    payment_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    description: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },

    created_timestamp: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "fees_management",
    createdAt: false,
    updatedAt: false,
  }
);

module.exports = FEES_MANAGEMENT;
