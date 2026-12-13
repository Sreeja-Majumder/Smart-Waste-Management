import express from 'express'
import { createComplaint, getComplaintById, getMyComplaints } from '../controllers/complaintController.js'
import { protect } from '../middleware/auth.js'
import upload from '../middleware/upload.js'

const router = express.Router()

router.use(protect) // every complaint route requires a logged-in citizen

router.route('/').get(getMyComplaints).post(upload.single('photo'), createComplaint)
router.get('/:id', getComplaintById)

export default router
