import mongoose from 'mongoose'

const collectionLogSchema = new mongoose.Schema(
  {
    workerId: { type: String, required: true },
    binId: { type: String, required: true },
    area: { type: String, required: true },
    wasteCollected: { type: Number, required: true },
    collectedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
)

export default mongoose.model('CollectionLog', collectionLogSchema)
