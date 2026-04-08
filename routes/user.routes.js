const express = require("express");
const { body } = require("express-validator");
const controller = require("../controllers/user.controller");
const validate = require("../middleware/validation.middleware");
const auth = require("../middleware/auth.middleware");

const router = express.Router();

// Register
router.post(
  "/register",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
  ],
  validate,
  controller.register
);

// Login
router.post(
  "/login",
  [
    body("email").isEmail(),
    body("password").notEmpty(),
  ],
  validate,
  controller.login
);

// Protected routes
router.get("/", auth, controller.getUsers);
router.get("/:id", auth, controller.getUser);
router.put("/:id", auth, controller.updateUser);
router.delete("/:id", auth, controller.deleteUser);

module.exports = router;