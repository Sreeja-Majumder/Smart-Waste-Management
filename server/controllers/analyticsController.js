import Schedule from '../models/Schedule.js'

export async function getAnalyticsOverview(req, res) {
  try {
    const totalSchedules = await Schedule.countDocuments()
    const completedSchedules = await Schedule.countDocuments({ status: 'Completed' })
    const pendingSchedules = await Schedule.countDocuments({ status: 'Pending' })

    res.status(200).json({
      success: true,
      data: { totalSchedules, completedSchedules, pendingSchedules },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export async function getWastePerArea(req, res) {
  try {
    const wasteData = await Schedule.aggregate([
      { $group: { _id: '$area', totalBins: { $sum: '$bins' } } },
      { $project: { _id: 0, area: '$_id', totalBins: 1 } },
    ])

    res.status(200).json({ success: true, data: wasteData })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export async function getWeeklyTrend(req, res) {
  try {
    const weeklyData = await Schedule.aggregate([
      { $group: { _id: { $dayOfWeek: '$date' }, totalCollections: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ])

    const days = ['', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const formattedData = weeklyData.map((item) => ({
      day: days[item._id],
      totalCollections: item.totalCollections,
    }))

    res.status(200).json({ success: true, data: formattedData })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export async function getComplaintStats(req, res) {
  try {
    const complaintStats = await Schedule.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
      { $project: { _id: 0, status: '$_id', count: 1 } },
    ])

    res.status(200).json({ success: true, data: complaintStats })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
