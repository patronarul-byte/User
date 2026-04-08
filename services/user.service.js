const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const { generateToken } = require("../utils/jwt");

exports.register = async (data) => {
  const existingUser = await userModel.getUserByEmail(data.email);
  if (existingUser) {
    throw { status: 400, message: "Email already registered" };
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  await userModel.createUser({
    name: data.name,
    email: data.email,
    password: hashedPassword,
  });

  return { message: "User registered successfully" };
};

exports.login = async (data) => {
  const user = await userModel.getUserByEmail(data.email);
  if (!user) {
    throw { status: 400, message: "Invalid email or password" };
  }

  const isMatch = await bcrypt.compare(data.password, user.password);
  if (!isMatch) {
    throw { status: 400, message: "Invalid email or password" };
  }

  const token = generateToken(user);

  return {
    message: "Login successful",
    token,
  };
};

exports.getUsers = async () => {
  return await userModel.getAllUsers();
};

exports.getUser = async (id) => {
  const user = await userModel.getUserById(id);
  if (!user) throw { status: 404, message: "User not found" };
  return user;
};

exports.updateUser = async (id, data) => {
  const user = await userModel.getUserById(id);
  if (!user) throw { status: 404, message: "User not found" };

  await userModel.updateUser(id, data);
  return { message: "User updated successfully" };
};

exports.deleteUser = async (id) => {
  const user = await userModel.getUserById(id);
  if (!user) throw { status: 404, message: "User not found" };

  await userModel.deleteUser(id);
  return { message: "User deleted successfully" };
};