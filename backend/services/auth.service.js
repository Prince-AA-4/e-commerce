import { Op } from "sequelize";
import { User } from "../database/models/user.model.js";
import bcrypt from "bcrypt";

export const registerUser = async ({
  fullName,
  userName,
  email,
  password,
  contact,
  role,
}) => {
  const userExists = await User.findOne({
    where: { [Op.or]: [{ email }, { userName }] },
  });
  if (userExists) {
    throw new Error("User already exists");
  }
  const salt = await bcrypt.genSalt(10);
  const hashpassword = await bcrypt.hash(password, salt);

  // create User
  const freshUser = await User.create({
    fullName,
    userName,
    email,
    password: hashpassword,
    contact,
    role,
  });
  // return user object without password
  const { password: _, ...userData } = freshUser.toJSON();
  return userData;
};

// Login user
export const loginUser = async ({ email, password }) => {
  // Check if email exists
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new Error("Wrong email or password");
  }
  // Check if password is valid
  const isValidPassword = await bcrypt.compare(password, user.password);
  if (!isValidPassword) {
    throw new Error("Wrong email or password");
  }
  const { password: _, ...userData } = user.toJSON();
  return userData;
};
