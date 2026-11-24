import session from "express-session";
import User from "../models/User.js";
import { AppError } from "../utils/AppError.js";

// 1.Register Controller..
export async function register(req, res) {
  try {
    const { name, email, phone, password } = req.body;

    // 1. Validate input
    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        status: "error",
        message: "All fields are required",
      });
    }
    if (password.length < 6) {
      return res.status(400).json({
        status: "error",
        message: "Password must have atleast 6 character",
      });
    }

    // 2. Is the email already used?
    const existing = await User.findOne({
      email: email.toLowerCase().trim(),
    });
    if (existing) {
      return res.status(400).json({
        status: "error",
        message: "Email Already exist",
      });
    }

    //3. Create the user
    const user = await User.create({
      name,
      email,
      phone,
      password,
    });

    // 4. Log them in: store what we need in the session (never the password)
    req.session.user = { id: user._id, name: user.name, role: user.role };

    res.status(201).json({
      status: "Success",
      message: "Registerd Successfully",
      data: {
        user: req.session.user,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: "error",
      message: "Server error",
    });
  }
}

//2. Log in controller ....
export async function login(req, res, next) {
  try {
    // 1. Fetch the user data from req.body ...
    const { email, password } = req.body;

    if (!email || !password || typeof email !== "string") {
      throw new AppError(400, "Please provide valid email or passwod");
    }
    // 2.find is the user exists
    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    const isPasswordCorrect = user
      ? await user.comparePassword(password)
      : false;

    if (!isPasswordCorrect) {
      throw new AppError(400, "password or email is not correct");
    }

    req.session.regenerate((err) => {
      if (err) return next(err);

      req.session.user = { name: user.name, role: user.role };

      req.session.save((saveErr) => {
        if (saveErr) return next(saveErr);

        res.status(200).json({
          status: "success",
          message: "Login successful",
          data: { user: req.session.user },
        });
      });
    });
  } catch (error) {
    return next(error);
  }
}

// Who is loged-IN (Who am I)

export async function me(req, res) {
  // console.log("the user is 🐵:", req.session.user);
  if (!req.session.user) {
    res.status(400).json({
      status: "Fail",
      message: "You are not loged in",
    });
  } else {
    res.status(200).json({
      status: "Success",
      message: "You are logged-in",
      data: {
        user: req.session.user,
      },
    });
  }
}
// Logou controller....
export async function logOut(req, res, next) {
  try {
    req.session.destroy((err) => {
      if (err) throw new AppError(500, `Unable to logout ${err}`);

      res.clearCookie("connect.sid");
      res.status(200).json({
        message: "Logged Out",
      });
    });
  } catch (err) {
    return next(err);
  }
}
