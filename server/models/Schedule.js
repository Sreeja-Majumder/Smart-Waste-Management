import mongoose from 'mongoose'

const scheduleSchema = new mongoose.Schema(
  {
    workerId: { type: String, required: true },
    area: { type: String, required: true },
    bins: { type: Number, required: true },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    status: { type: String, enum: ['Pending', 'In Progress', 'Completed'], default: 'Pending' },
    completedAt: { type: Date },
  },
  { timestamps: true },
)

export default mongoose.model('Schedule', scheduleSchema)
