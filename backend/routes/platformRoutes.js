import express from 'express';
import { getPlatformHandles, updatePlatformHandles } from '../controllers/platformController.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();   

router.get('/', authenticate, getPlatformHandles);
router.put('/', authenticate, updatePlatformHandles);

export default router;
