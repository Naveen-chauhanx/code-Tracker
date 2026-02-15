import Platform from '../models/Platform.js';
import User from '../models/User.js';

export const getPlatformHandles = async (req, res) => {
  try {
    const data = await Platform.findOne({ userId: req.userId });
    res.status(200).json(data || {});
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch platform handles' });
  }
};

export const updatePlatformHandles = async (req, res) => {
  try {
    const updated = await Platform.findOneAndUpdate(
      { userId: req.userId },
      { $set: req.body },
      { new: true, upsert: true }
    );

    // Calculate total questions across all platforms
    const platformData = await Platform.findOne({ userId: req.userId });
    let totalQ = 0;
    
    if (platformData) {
      totalQ += platformData.codeforce?.totalQuestions || 0;
      totalQ += platformData.leetcode?.totalQuestions || 0;
      totalQ += platformData.gfg?.totalQuestions || 0;
      totalQ += platformData.codingninja?.totalQuestions || 0;
    }

    // Update user's totalQ field
    await User.findByIdAndUpdate(req.userId, { totalQ });

    // Update all user ranks
    await updateUserRanks();

    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update platform handles' });
  }
};