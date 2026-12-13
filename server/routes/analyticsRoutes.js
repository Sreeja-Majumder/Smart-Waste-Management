import express from 'express'
import {
  getAnalyticsOverview,
  getWastePerArea,
  getWeeklyTrend,
  getComplaintStats,
} from '../controllers/analyticsController.js'

const router = express.Router()

router.get('/overview', getAnalyticsOverview)
router.get('/waste-per-area', getWastePerArea)
router.get('/weekly-trend', getWeeklyTrend)
router.get('/complaint-stats', getComplaintStats)

export default router
