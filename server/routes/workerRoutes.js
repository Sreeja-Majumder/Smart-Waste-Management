import express from 'express';
import { createWorker, deleteWorker, getWorkers, updateWorker } from '../controllers/workerController.js';
import { verifyToken, verifyAdmin } from '../middlewares/authMiddleware.js';
import { handleValidationErrors, validateObjectId, validateWorker } from '../utils/validators.js';

const router = express.Router();

router.get('/', getWorkers);
router.post('/', verifyToken, verifyAdmin, validateWorker, handleValidationErrors, createWorker);
router.put('/:id', verifyToken, verifyAdmin, validateObjectId, validateWorker, handleValidationErrors, updateWorker);
router.delete('/:id', verifyToken, verifyAdmin, validateObjectId, handleValidationErrors, deleteWorker);

export default router;
