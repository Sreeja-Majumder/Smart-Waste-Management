import ContactMessage from '../models/ContactMessage.js'

export async function createContactMessage(req, res, next) {
  try {
    const { name, email, subject, message } = req.body

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'All contact form fields are required' })
    }

    const contactMessage = await ContactMessage.create({
      name,
      email,
      subject,
      message,
    })

    res.status(201).json({
      success: true,
      message: 'Your message has been saved successfully',
      contactMessage: {
        id: contactMessage._id,
        name: contactMessage.name,
        email: contactMessage.email,
        subject: contactMessage.subject,
        createdAt: contactMessage.createdAt,
      },
    })
  } catch (error) {
    next(error)
  }
}
