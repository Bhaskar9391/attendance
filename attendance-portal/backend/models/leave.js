const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Leave = sequelize.define("Leave", {
  userId: DataTypes.INTEGER,
  startDate: DataTypes.DATEONLY,
  endDate: DataTypes.DATEONLY,
  type: DataTypes.STRING,
  reason: DataTypes.TEXT,
  status: {
    type: DataTypes.STRING,
    defaultValue: "Pending",
  },
});

module.exports = Leave;