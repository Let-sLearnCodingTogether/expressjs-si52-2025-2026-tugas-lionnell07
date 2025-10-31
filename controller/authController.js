import dreamSchema from "../model/dreamSchema.js";
import { hash } from "../utils/hashUtil.js";
import { jwtSignUtil } from "../utils/jwtSignUtil.js";
import { compare } from "bcrypt";

export const register = async (req, res) => {
  try {
    const registerData = req.body;
    console.log(registerData);

    const hashPassword = hash(registerData.password);

    await dreamSchema.create({
      username: registerData.username,
      email: registerData.email,
      password: hashPassword,
    });

    res.status(201).json({
      message: "Registrasi berhasil, silakan login.",
      data: null,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      data: null,
    });
  }
};

export const login = async (req, res) => {
  try {
    const loginData = req.body;

    const user = await dreamSchema.findOne({
      email: loginData.email,
    });

    if (!user) {
      return res.status(404).json({
        message: "User tidak ditemukan.",
        data: null,
      });
    }

   
    const isMatch = await compare(loginData.password, user.password);

    if (isMatch) {
      return res.status(200).json({
        message: "Login berhasil!",
        data: {
          username: user.username,
          email: user.email,
          token: jwtSignUtil(user),
        },
      });
    }

    return res.status(401).json({
      message: "Password salah, login gagal.",
      data: null,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      data: null,
    });
  }
};
