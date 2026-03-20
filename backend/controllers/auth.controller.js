import generateToken from "../utils/generateToken.js";
import { registerUser } from "../services/auth.service.js";
import { loginUser } from "../services/auth.service.js";

export const registeration = async (req, res) => {
  try {
    const user = await registerUser(req.body);
    const token = generateToken(res, user.id, user.role);

    return res.status(201).json({
      success: true,
      message: "User registered succesfully",
      user,
      token,
    });
  } catch (error) {
    if (error.message === "User already exits") {
      return res.status(400).json({ success: false, message: error.message });
    }
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error!!!" });
  }
};

export const login = async (req, res) => {
  try {
    const user = await loginUser(req.body);
    const token = generateToken(res, user.id, user.role);

    return res.status(200).json({
      success: true,
      message: "User logged in successfully",
      user,
      token,
    });
  } catch (error) {
    if (error.message === "Wrong email or password") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    return res.status(500).json({
      success: false,
      message: "Internal Server Error!!!",
    });
  }
};
