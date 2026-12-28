import { db } from "../db.js";
import bcrypt from "bcrypt";
import {
  generateAccesToken,
  generateRefrestToken,
} from "../utils/generateToken";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
};

const publicUser = (user) => ({
  id: user.id,
  username: user.username,
});

export const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const [rows] = await db.query(
      "SELECT * FROM users WHERE username = LIMIT 1",
    );
    const user = rows[0];

    const isMatch = bcrypt.compare(password, user.password);

    const accesToken = generateAccesToken(user);
    const refreshToken = generateRefrestToken(user);

    res.cookie("refreshToken", refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Login Successful",
      accesToken,
      user: publicUser(user),
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ message: "Login Error in Controller" });
  }
};

