import Event from '../models/Event.js'

export async function getEvents(req, res) {
  try {
    const events = await Event.find()
    res.status(200).json({ success: true, data: events })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export async function getEventById(req, res) {
  try {
    const event = await Event.findById(req.params.id)
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' })
    }
    res.status(200).json({ success: true, data: event })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export async function joinEvent(req, res) {
  try {
    const event = await Event.findById(req.params.id)
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' })
    }
    if (event.seatsRemaining <= 0) {
      return res.status(400).json({ success: false, message: 'No seats available' })
    }
    event.seatsRemaining -= 1
    await event.save()
    res.status(200).json({ success: true, message: 'Successfully registered for the event', data: event })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
