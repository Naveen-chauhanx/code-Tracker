import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  username: { type: String, unique: true, required: true, lowercase: true, trim: true },
  email: { type: String, unique: true, required: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  team: { 
    type: String, 
    default: '', 
    enum: ['', 'blue', 'red'],
    lowercase: true,
    trim: true
  },
  bio: { type: String, default: 'Full-stack developer | Competitive programmer | Open source enthusiast' },
  profileImage: { type: String, default: '' },
  rank: { 
    type: Number, 
    default: 0,
    min: 0 // Ensure rank is never negative
  },
  totalQ: { 
    type: Number, 
    default: 0,
    min: 0 // Ensure total questions is never negative
  },
  isVerified: { type: Boolean, default: false },
  verificationCode: String,
  codeExpiry: Date,
});

export default mongoose.model('User', userSchema);