import mongoose from 'mongoose'

const repairTipSchema = new mongoose.Schema(
  {
    item: { type: String, required: true },
    problem: { type: String, required: true },
    solution: { type: String, required: true },
    benefit: { type: String, required: true },
  },
  { timestamps: true },
)

export default mongoose.model('RepairTip', repairTipSchema)
