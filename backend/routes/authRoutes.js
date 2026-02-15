import express from 'express';
import { signup, login, verifyCode, resendCode, forgotPassword, resetPassword, getUserData, checkUsername, updateProfile, getTeamMembers, getTeamStats} from '../controllers/authController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import dotenv from 'dotenv';
dotenv.config(); // ✅ this must come before any use of process.env


const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/verify', verifyCode);
router.post('/resend-code', resendCode);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:id/:token', resetPassword);
router.get('/user', authenticate, getUserData);
router.get('/check-username', authenticate, checkUsername);
router.put('/profile', authenticate, updateProfile);
router.get('/team-members', authenticate, getTeamMembers);
router.get('/team-stats', authenticate, getTeamStats);

export default router;
