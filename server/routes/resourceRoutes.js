import express from 'express'
import { getResourceById, getResources, searchWasteItem } from '../controllers/resourceController.js'

const router = express.Router()

// Educational content — public, no login required
router.get('/', getResources)
router.get('/search', searchWasteItem)
router.get('/:id', getResourceById)

export default router
