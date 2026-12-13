import mongoose from 'mongoose'

const rewardSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    rewardName: { type: String, required: true },
    pointsUsed: { type: Number, required: true },
    redeemedDate: { type: Date, default: Date.now },
    status: { type: String, enum: ['Pending', 'Redeemed', 'Delivered'], default: 'Pending' },
  },
  { timestamps: true },
)

export default mongoose.model('Reward', rewardSchema)
