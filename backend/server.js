import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import connectDB from "./config/db.js";
import platformRoutes from "./routes/platformRoutes.js";
import User from "./models/User.js"; // Import User model

dotenv.config();
const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,

}));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

connectDB();

// Define the updateUserRanks function
const updateUserRanks = async () => {
  try {
    // Get all users sorted by totalQ in descending order
    const users = await User.find({}).sort({ totalQ: -1 });

    // Update ranks based on position
    for (let i = 0; i < users.length; i++) {
      await User.findByIdAndUpdate(users[i]._id, { rank: i + 1 });
    }
    console.log("User ranks updated successfully");
  } catch (err) {
    console.error("Error updating ranks:", err);
  }
};

// Initial rank update when server starts
updateUserRanks().then(() => {
  console.log("Initial rank update completed");
});

// Update ranks every hour (optional)
setInterval(async () => {
  try {
    await updateUserRanks();
    console.log("Periodic rank update completed");
  } catch (err) {
    console.error("Periodic rank update failed:", err);
  }
}, 60 * 60 * 1000); // 1 hour in milliseconds

// Update ranks every hour
setInterval(async () => {
  try {
    // This will automatically update team ranks when called
    const teams = await User.aggregate([
      {
        $match: { team: { $in: ["red", "blue"] } },
      },
      {
        $group: {
          _id: "$team",
          totalQ: { $sum: "$totalQ" },
        },
      },
      {
        $sort: { totalQ: -1 },
      },
    ]);

    console.log(
      "Team ranks updated:",
      teams.map((t) => `${t._id}: ${t.totalQ} questions`)
    );
  } catch (err) {
    console.error("Error updating team ranks:", err);
  }
}, 60 * 60 * 1000); // 1 hour

app.use("/api/platforms", platformRoutes);
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
