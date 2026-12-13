import Complaint from '../models/Complaint.js'
import User from '../models/User.js'

const POINTS_PER_REPORT = 20
const BADGE_THRESHOLDS = [
  { points: 100, name: 'Green Citizen' },
  { points: 300, name: 'Eco Warrior' },
  { points: 500, name: 'Community Hero' },
]

function formatComplaint(complaint) {
  return {
    id: complaint._id,
    user: complaint.user,
    binLocation: complaint.binLocation,
    description: complaint.description,
    photo: complaint.photo,
    status: complaint.status,
    priority: complaint.priority,
    createdAt: complaint.createdAt,
  }
}

// POST /api/complaints  (logged-in user only, photo optional)
export async function createComplaint(req, res, next) {
  try {
    const { binLocation, description, priority } = req.body

    if (!binLocation || !description) {
      return res.status(400).json({
        success: false,
        message: 'Bin location and description are required',
      })
    }

    const complaint = await Complaint.create({
      user: req.user._id, // taken from the verified JWT, never trust req.body for this
      binLocation,
      description,
      priority,
      photo: req.file ? req.file.filename : '',
    })

    // Update this citizen's stats — the single source of truth is now the database,
    // not localStorage (the old frontend code kept its own separate copy that never matched this).
    const user = await User.findById(req.user._id)
    user.totalReports += 1
    user.ecoPoints += POINTS_PER_REPORT

    const newlyUnlocked = []
    for (const badge of BADGE_THRESHOLDS) {
      if (user.ecoPoints >= badge.points && !user.badges.includes(badge.name)) {
        user.badges.push(badge.name)
        newlyUnlocked.push(badge.name)
      }
    }
    await user.save()

    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully',
      complaint: formatComplaint(complaint),
      pointsAwarded: POINTS_PER_REPORT,
      newBadges: newlyUnlocked,
      ecoPoints: user.ecoPoints,
    })
  } catch (error) {
    next(error)
  }
}

// GET /api/complaints  (only the logged-in citizen's own complaints)
export async function getMyComplaints(req, res, next) {
  try {
    const complaints = await Complaint.find({ user: req.user._id }).sort({ createdAt: -1 })

    res.json({
      success: true,
      complaints: complaints.map(formatComplaint),
    })
  } catch (error) {
    next(error)
  }
}

// GET /api/complaints/:id  (only if it belongs to the logged-in citizen)
export async function getComplaintById(req, res, next) {
  try {
    const complaint = await Complaint.findOne({ _id: req.params.id, user: req.user._id })

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' })
    }

    res.json({ success: true, complaint: formatComplaint(complaint) })
  } catch (error) {
    next(error)
  }
}
