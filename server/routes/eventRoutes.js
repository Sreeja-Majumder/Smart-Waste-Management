import express from 'express'
import { getEventById, getEvents, joinEvent } from '../controllers/eventController.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.get('/', getEvents)
router.get('/:id', getEventById)
router.post('/:id/join', protect, joinEvent) // joining requires login, browsing doesn't

export default router
