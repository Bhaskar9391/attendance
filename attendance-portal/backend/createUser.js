const sequelize = require("./config/db");
const User = require("./models/user");
const bcrypt = require("bcryptjs");

async function createUser() {
  await sequelize.sync();

  const hashed = await bcrypt.hash("1234", 10);

  await User.create({
    username: "admin",
    password: hashed,
  });

  console.log("✅ User created");
}

createUser();