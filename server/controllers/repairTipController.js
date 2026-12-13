import RepairTip from '../models/RepairTip.js'

export async function getRepairTips(req, res) {
  try {
    const repairTips = await RepairTip.find()
    res.status(200).json({ success: true, data: repairTips })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export async function getRepairTipById(req, res) {
  try {
    const repairTip = await RepairTip.findById(req.params.id)
    if (!repairTip) {
      return res.status(404).json({ success: false, message: 'Repair tip not found' })
    }
    res.status(200).json({ success: true, data: repairTip })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
