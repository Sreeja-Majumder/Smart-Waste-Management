import User from '../models/User.js'

// GET /api/users/:id
export async function getUserById(req, res) {
  try {
    const user = await User.findById(req.params.id)
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' })
    }
    res.status(200).json({ success: true, data: user })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// PUT /api/users/:id
export async function updateUser(req, res) {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' })
    }
    res.status(200).json({ success: true, data: user })
  } catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
}

// PUT /api/users/:id/avatar  (multipart form, field name "avatar")
export async function uploadAvatar(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No image file was uploaded' })
    }

    const user = await User.findByIdAndUpdate(req.params.id, { avatar: req.file.filename }, { new: true })

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' })
    }

    res.status(200).json({ success: true, data: user })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// PUT /api/users/:id/notifications/read
export async function markNotificationsAsRead(req, res) {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: { 'notifications.$[].read': true } },
      { new: true },
    )
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' })
    }
    res.status(200).json({ success: true, data: user.notifications })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
