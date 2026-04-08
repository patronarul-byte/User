const db = require("../config/db");

exports.createUser = async (user) => {
  const [result] = await db.execute(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [user.name, user.email, user.password]
  );
  return result;
};

exports.getUserByEmail = async (email) => {
  const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

exports.getAllUsers = async () => {
  const [rows] = await db.execute("SELECT id, name, email FROM users");
  return rows;
};

exports.getUserById = async (id) => {
  const [rows] = await db.execute("SELECT id, name, email FROM users WHERE id = ?", [id]);
  return rows[0];
};

exports.updateUser = async (id, user) => {
  const [result] = await db.execute(
    "UPDATE users SET name=?, email=? WHERE id=?",
    [user.name, user.email, id]
  );
  return result;
};

exports.deleteUser = async (id) => {
  const [result] = await db.execute("DELETE FROM users WHERE id=?", [id]);
  return result;
};