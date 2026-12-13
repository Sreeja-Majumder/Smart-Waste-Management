import Quiz from '../models/Quiz.js'

export async function getQuizzes(req, res) {
  try {
    const quizzes = await Quiz.find()
    res.status(200).json({ success: true, data: quizzes })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
