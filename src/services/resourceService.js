import { apiRequest } from './api.js'

export const getResources = async () => {
  const data = await apiRequest('/resources')
  return data.data
}

export const searchWasteItem = async (item) => {
  const data = await apiRequest(`/resources/search?item=${encodeURIComponent(item)}`)
  return data.data
}
