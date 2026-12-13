import Schedule from '../models/Schedule.js'

export async function createSchedule(req, res) {
  try {
    const schedule = await Schedule.create(req.body)
    res.status(201).json({ success: true, message: 'Schedule Created Successfully', data: schedule })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export async function getAllSchedules(req, res) {
  try {
    const schedules = await Schedule.find()
    res.status(200).json({ success: true, count: schedules.length, data: schedules })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export async function updateSchedule(req, res) {
  try {
    const schedule = await Schedule.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })

    if (!schedule) {
      return res.status(404).json({ success: false, message: 'Schedule not found' })
    }

    res.status(200).json({ success: true, message: 'Schedule Updated Successfully', data: schedule })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export async function markScheduleComplete(req, res) {
  try {
    const schedule = await Schedule.findByIdAndUpdate(
      req.params.id,
      { status: 'Completed', completedAt: new Date() },
      { new: true },
    )

    if (!schedule) {
      return res.status(404).json({ success: false, message: 'Schedule not found' })
    }

    res.status(200).json({ success: true, message: 'Schedule marked as completed', data: schedule })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export async function deleteSchedule(req, res) {
  try {
    const schedule = await Schedule.findByIdAndDelete(req.params.id)

    if (!schedule) {
      return res.status(404).json({ success: false, message: 'Schedule not found' })
    }

    res.status(200).json({ success: true, message: 'Schedule Deleted Successfully' })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
