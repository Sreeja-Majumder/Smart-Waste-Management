import Reward from '../models/Reward.js'
import User from '../models/User.js'

export async function getRewardsByUser(req, res) {
  try {
    const rewards = await Reward.find({ userId: req.params.userId }).sort({ redeemedDate: -1 })
    res.status(200).json({ success: true, data: rewards })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// Redeem a reward — checks the user actually has enough eco-points and deducts them.
// The old version just created a Reward record with no balance check at all,
// so points could be spent over and over for free.
export async function createReward(req, res) {
  try {
    const { userId, rewardName, pointsUsed } = req.body

    if (!userId || !rewardName || !pointsUsed) {
      return res.status(400).json({ success: false, message: 'userId, rewardName, and pointsUsed are required' })
    }

    const user = await User.findById(userId)
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' })
    }

    if (user.ecoPoints < pointsUsed) {
      return res.status(400).json({ success: false, message: 'Not enough eco-points for this reward' })
    }

    const reward = await Reward.create({ userId, rewardName, pointsUsed })

    user.ecoPoints -= pointsUsed
    await user.save()

    res.status(201).json({ success: true, data: reward, remainingPoints: user.ecoPoints })
  } catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
}
