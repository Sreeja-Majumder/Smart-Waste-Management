import mongoose from 'mongoose'

const educationalResourceSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['category', 'waste-item'], required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    content: { type: String, default: '' },
    wasteItem: { type: String, default: '' },
    binType: { type: String, default: '' },
  },
  { timestamps: true },
)

export default mongoose.model('EducationalResource', educationalResourceSchema)
