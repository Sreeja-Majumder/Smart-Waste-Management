import { apiRequest, authHeaders } from './api.js'

export const getRewards = async (userId) => {
  const data = await apiRequest(`/rewards/${userId}`, { headers: authHeaders() })
  return data.data
}

export const redeemReward = async (userId, rewardName, pointsUsed) => {
  const data = await apiRequest('/rewards', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ userId, rewardName, pointsUsed }),
  })
  return data // { success, data: reward, remainingPoints }
}
