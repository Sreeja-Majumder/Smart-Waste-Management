import express from 'express'
import { createReward, getRewardsByUser } from '../controllers/rewardController.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.use(protect)

router.get('/:userId', getRewardsByUser)
router.post('/', createReward)

export default router
