const express = require("express");
const sequelize = require("./config/db");
const User = require("./models/user");
const app = express();
const Attendance = require("./models/Attendance");
const Leave = require("./models/leave");
app.use(express.json());
app.use("/auth", require("./routes/auth"));
app.use("/attendance", require("./routes/attendance"));
app.use("/leave", require("./routes/leave"));
// Test DB connection
sequelize.authenticate()
  .then(() => console.log("✅ DB Connected"))
  .catch(err => console.log("❌ Error:", err));

// Start server
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});

sequelize.sync()
  .then(() => console.log("✅ Tables Created"))
  .catch(err => console.log(err));

