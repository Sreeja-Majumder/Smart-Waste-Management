import express from 'express';
import { createNotification, deleteNotification, getNotifications } from '../controllers/notificationController.js';
import { verifyToken, verifyAdmin } from '../middlewares/authMiddleware.js';
import { handleValidationErrors, validateNotification } from '../utils/validators.js';

const router = express.Router();

router.get('/', verifyToken, verifyAdmin, getNotifications);
router.post('/', verifyToken, verifyAdmin, validateNotification, handleValidationErrors, createNotification);
router.delete('/:id', verifyToken, verifyAdmin, deleteNotification);

export default router;
