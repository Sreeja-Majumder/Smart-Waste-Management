import express from 'express';
import { deleteUser, getAdminComplaints, getAdminUsers, getDashboardStats, updateComplaintStatus, updateUserRole } from '../controllers/adminController.js';
import { verifyAdmin, verifyToken } from '../middlewares/authMiddleware.js';
import { handleValidationErrors, validateComplaintStatus, validateObjectId, validateRoleUpdate } from '../utils/validators.js';

const router = express.Router();

router.use(verifyToken, verifyAdmin);
router.get('/dashboard', getDashboardStats);
router.get('/users', getAdminUsers);
router.delete('/users/:id', validateObjectId, handleValidationErrors, deleteUser);
router.put('/users/:id/role', validateRoleUpdate, handleValidationErrors, updateUserRole);
router.get('/complaints', getAdminComplaints);
router.put('/complaints/:id/status', validateComplaintStatus, handleValidationErrors, updateComplaintStatus);

export default router;
