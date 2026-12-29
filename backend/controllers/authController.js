import { db } from "../db.js";
import bcrypt from "bcrypt";
import {
  generateAccesToken,
  generateRefreshtToken,
} from "../utils/generateToken.js";
import jwt from "jsonwebtoken";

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

    if (!isMatch) {
      return res.status(404).json({ message: "Invalid Credentials" });
    }

    const accesToken = generateAccesToken(user);
    const refreshToken = generateRefreshtToken(user);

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

export const refresh = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    // IMplement a check if token does exist
    if(!refreshToken){
      return res.status(401).json({
        message : "Refresh Token isn't found"
      })
    }

    // Verify against .env token
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    const [rows] = await db.query("SELECT * FROM users WHERE id = ? LIMIT 1", [
      decoded.id,
    ]);

    const user = rows[0]

    const accesToken = generateAccesToken(user);

    return res.status(200).json({
      accesToken,
      user: publicUser(user),
    });
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

export const logout = async (req,res) =>{
  res.clearCookie("refreshToken", cookieOptions)

  return res.status(200).json({message : "Logout Successfully", statusCode: 200})
}
