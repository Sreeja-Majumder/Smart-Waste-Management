import express from 'express'
import { getRepairTipById, getRepairTips } from '../controllers/repairTipController.js'

const router = express.Router()

router.get('/', getRepairTips)
router.get('/:id', getRepairTipById)

export default router
