import User from "../models/User.js";
import Platform from "../models/Platform.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import generateCode from "../utils/generateCode.js";
import { sendVerificationEmail } from "../services/mailService.js";
import dotenv from "dotenv";
dotenv.config(); // ✅ this must come before any use of process.env



export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    const resetLink = `http://localhost:5173/reset_password/${user._id}/${token}`;

    await sendVerificationEmail(email, "forgot", resetLink);

    res.status(200).json({ message: "Password reset link sent to email" });
    console.log("Reset link sent");
  } catch (err) {
    console.error("Forgot password error:", err);
    res.status(500).json({ error: "Failed to process request" });
  }
};

export const resetPassword = async (req, res) => {
  const { id, token } = req.params;
  const { password } = req.body;

  jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
    if (err) {
      return res.status(400).json({ error: "Invalid or expired token" });
    }
    console.log(id, " ", password);

    try {
      const hash = await bcrypt.hash(password, 10);
      await User.findByIdAndUpdate(id, { password: hash });
      res.status(200).json({ message: "Password updated successfully" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to update password" });
    }
  });
};

export const checkUsername = async (req, res) => {
  try {
    const { username } = req.query;
    const existingUser = await User.findOne({ username });

    // Allow if username belongs to the same logged-in user
    if (existingUser && existingUser._id.toString() !== req.userId) {
      return res.json({ available: false });
    }

    return res.json({ available: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to check username" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const updates = req.body;
    const user = await User.findByIdAndUpdate(
      req.userId,
      { $set: updates },
      { new: true, runValidators: true }
    ).select("-password -verificationCode -codeExpiry -__v");

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (err) {
    console.error("Update profile error:", err); // <= check your terminal!
    res.status(500).json({ error: "Failed to update profile" });
  }
};

// authController.js
export const signup = async (req, res) => {
  const { name, email, password, team } = req.body;

  try {
    // Validate team if provided
    if (team && !["blue", "red"].includes(team.toLowerCase())) {
      return res.status(400).json({ error: "Invalid team selection" });
    }

    // Check for existing email
    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ error: "Email already exists" });

    // Generate a unique username
    let username;
    let exists = true;
    while (exists) {
      const prefix = Math.floor(Math.random() * 90 + 10);
      const suffix = Math.floor(Math.random() * 90 + 10);
      username = `${prefix}${name}${suffix}`.replace(/\s+/g, "").toLowerCase();

      const userWithSameUsername = await User.findOne({ username });
      if (!userWithSameUsername) {
        exists = false;
      }
    }

    // Hash password and generate verification code
    const hash = await bcrypt.hash(password, 10);
    const code = generateCode();

    // Create new user
    const user = await User.create({
      name,
      username,
      email,
      rank: 0,
      totalQ: 0,
      password: hash,
      team: team.toLowerCase(), // ensure lowercase
      bio: "Full-stack developer | Competitive programmer",
      isVerified: false,
      verificationCode: code,
      codeExpiry: new Date(Date.now() + 10 * 60 * 1000),
    });

    // Create corresponding Platform document
    await Platform.create({
      userId: user._id,
      // Other platforms will have default empty usernames
    });

    // Send verification email
    try {
      await sendVerificationEmail(email, "signup", code);
    } catch (emailErr) {
      console.error("Email error:", emailErr);
      return res
        .status(500)
        .json({ error: "User created, but failed to send email" });
    }

    res.status(201).json({
      message: "Signup successful, verification code sent!",
      username,
      team: user.team, // return team for frontend usage
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "Signup failed. Please try again." });
  }
};

export const verifyCode = async (req, res) => {
  const { email, code } = req.body;
  try {
    const user = await User.findOne({ email });
    if (
      !user ||
      user.verificationCode !== code ||
      user.codeExpiry < Date.now()
    ) {
      return res.status(400).json({ error: "Invalid or expired code" });
    }
    user.isVerified = true;
    user.verificationCode = null;
    user.codeExpiry = null;
    await user.save();

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.json({ token, message: "Verification successful" });
  } catch (err) {
    res.status(500).json({ error: "Verification failed" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    if (!user.isVerified) return res.status(403).json({ shouldVerify: true });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: "Login failed" });
  }
};

export const resendCode = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    const code = generateCode();
    user.verificationCode = code;
    user.codeExpiry = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    await sendVerificationEmail(email, code);
    res.json({ message: "Code resent" });
  } catch (err) {
    res.status(500).json({ error: "Could not resend code" });
  }
};

export const getUserData = async (req, res) => {
  try {
    // Fetch user data
    const user = await User.findById(req.userId).select(
      "-password -verificationCode -codeExpiry -__v"
    );

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Fetch platform data for this user
    const platformData = await Platform.findOne({ userId: req.userId }).select(
      "-__v -_id -userId"
    );

    // Calculate total questions if platformData exists
    let totalQ = 0;
    if (platformData) {
      totalQ += platformData.codeforce?.totalQuestions || 0;
      totalQ += platformData.leetcode?.totalQuestions || 0;
      totalQ += platformData.gfg?.totalQuestions || 0;
      totalQ += platformData.codingninja?.totalQuestions || 0;
    }

    // Update user's totalQ if different
    if (user.totalQ !== totalQ) {
      await User.findByIdAndUpdate(req.userId, { totalQ });
      user.totalQ = totalQ;
    }

    // Combine the data
    const responseData = {
      ...user.toObject(), // Convert Mongoose document to plain object
      platforms: platformData || {
        codeforce: { username: "", totalQuestions: 0 },
        leetcode: { username: "", totalQuestions: 0 },
        gfg: { username: "", totalQuestions: 0 },
        codingninja: { username: "", totalQuestions: 0 },
      },
    };

    res.status(200).json(responseData);
  } catch (err) {
    console.error("Get user data error:", err);
    res.status(500).json({ error: "Failed to fetch user data" });
  }
};

export const getTeamMembers = async (req, res) => {
  const { team } = req.query;
  if (!team || !["blue", "red"].includes(team.toLowerCase())) {
    return res.status(400).json({ error: "Invalid team name" });
  }

  try {
    const members = await User.find({ team: team.toLowerCase() })
      .select("username rank totalQ bio")
      .sort({ rank: 1 }); // Sort by rank ascending (1 is highest)
    res.json(members);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch team members" });
  }
};

export const getTeamStats = async (req, res) => {
  try {
    // Get all teams with their total questions
    const teams = await User.aggregate([
      {
        $match: { team: { $in: ['red', 'blue'] } }
      },
      {
        $group: {
          _id: '$team',
          totalQ: { $sum: '$totalQ' },
          memberCount: { $sum: 1 }
        }
      },
      {
        $sort: { totalQ: -1 } // Sort by total questions descending
      }
    ]);

    // Add ranks based on sorted position
    const rankedTeams = teams.map((team, index) => ({
      ...team,
      rank: index + 1
    }));

    res.status(200).json(rankedTeams);
  } catch (err) {
    console.error('Error getting team stats:', err);
    res.status(500).json({ error: 'Failed to get team stats' });
  }
};