import Schedule from '../models/Schedule.js'
import CollectionLog from '../models/CollectionLog.js'

export async function getReports(req, res) {
  try {
    const totalSchedules = await Schedule.countDocuments()
    const completedSchedules = await Schedule.countDocuments({ status: 'Completed' })

    const totalWaste = await CollectionLog.aggregate([
      { $group: { _id: null, total: { $sum: '$wasteCollected' } } },
    ])

    res.status(200).json({
      success: true,
      data: {
        totalSchedules,
        completedSchedules,
        totalWaste: totalWaste.length > 0 ? totalWaste[0].total : 0,
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
