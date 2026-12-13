import express from 'express'
import { getUserById, markNotificationsAsRead, updateUser, uploadAvatar } from '../controllers/userController.js'
import { protect } from '../middleware/auth.js'
import upload from '../middleware/upload.js'

const router = express.Router()

router.use(protect) // profile data is private to the logged-in citizen

router.get('/:id', getUserById)
router.put('/:id', updateUser)
router.put('/:id/avatar', upload.single('avatar'), uploadAvatar)
router.put('/:id/notifications/read', markNotificationsAsRead)

export default router
