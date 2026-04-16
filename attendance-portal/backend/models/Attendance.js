const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Attendance = sequelize.define("Attendance", {
  userId: {
    type: DataTypes.INTEGER,
  },
  date: DataTypes.DATEONLY,
  checkIn: DataTypes.DATE,
  checkOut: DataTypes.DATE,
});

module.exports = Attendance;