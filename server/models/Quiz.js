import mongoose from 'mongoose'

const quizSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    options: { type: [String], required: true },
    correctAnswer: { type: String, required: true },
    explanation: { type: String, default: '' },
  },
  { timestamps: true },
)

export default mongoose.model('Quiz', quizSchema)
