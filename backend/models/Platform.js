import mongoose from 'mongoose';

const platformSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  codeforce: { 
    username: { type: String, default: '' },
    totalQuestions: { type: Number, default: 0 }
  },
  leetcode: { 
    username: { type: String, default: '' },
    totalQuestions: { type: Number, default: 0 }
  },
  gfg: { 
    username: { type: String, default: '' },
    totalQuestions: { type: Number, default: 0 }
  },
  codingninja: { 
    username: { type: String, default: '' },
    totalQuestions: { type: Number, default: 0 }
  },
});

export default mongoose.model('Platform', platformSchema);