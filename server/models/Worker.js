import mongoose from 'mongoose';

const workerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    area: { type: String, required: true },
    status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
    assignedSchedule: { type: String, default: 'Morning' },
    availability: { type: Number, default: 80 },
  },
  { timestamps: true }
);

export default mongoose.model('Worker', workerSchema);
