import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import complaintRoutes from './routes/complaintRoutes.js'
import contactRoutes from './routes/contactRoutes.js'
import eventRoutes from './routes/eventRoutes.js'
import quizRoutes from './routes/quizRoutes.js'
import repairTipRoutes from './routes/repairTipRoutes.js'
import resourceRoutes from './routes/resourceRoutes.js'
import rewardRoutes from './routes/rewardRoutes.js'
import userRoutes from './routes/userRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import notificationRoutes from './routes/notificationRoutes.js'
import workerRoutes from './routes/workerRoutes.js'
import scheduleRoutes from './routes/scheduleRoutes.js'
import analyticsRoutes from './routes/analyticsRoutes.js'
import reportRoutes from './routes/reportRoutes.js'

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const app = express()
const port = process.env.PORT || 5000

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  }),
)
app.use(express.json())

// Serve uploaded complaint photos, e.g. http://localhost:5000/uploads/<filename>
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Member 1 backend is running' })
})

app.use('/api/auth', authRoutes)
app.use('/api/complaints', complaintRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/users', userRoutes)
app.use('/api/rewards', rewardRoutes)
app.use('/api/resources', resourceRoutes)
app.use('/api/quizzes', quizRoutes)
app.use('/api/repair-tips', repairTipRoutes)
app.use('/api/events', eventRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/workers', workerRoutes)
app.use('/api/schedules', scheduleRoutes)
app.use('/api/analytics', analyticsRoutes)
app.use('/api/reports', reportRoutes)

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'API route not found' })
})

app.use((err, req, res, next) => {
  const status = err.statusCode || 500
  res.status(status).json({
    success: false,
    message: err.message || 'Server error',
  })
})

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Member 1 backend running on http://localhost:${port}`)
  })
})
