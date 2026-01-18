const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize.config");

const DEMO_USER = sequelize.define(
  "DEMO_USER",
  {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    role_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "role",
        key: "role_id",
      },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
    },

    email_id: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { isEmail: true },
    },

    contact: {
      type: DataTypes.NUMBER,
      allowNull: true,
    },

    dob: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },

    created_timestamp: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: DataTypes.NOW,
    },

    updated_timestamp: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: DataTypes.NOW,
    },

    updated_by: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    tableName: "demo_users",
    createdAt: false,
    updatedAt: false,
  }
);

module.exports = DEMO_USER;
