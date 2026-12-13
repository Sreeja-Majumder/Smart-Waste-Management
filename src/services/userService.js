import { apiRequest, authHeaders } from './api.js'

export const getUser = async (id) => {
  const data = await apiRequest(`/users/${id}`, { headers: authHeaders() })
  return data.data
}

export const markNotificationsAsRead = async (id) => {
  const data = await apiRequest(`/users/${id}/notifications/read`, {
    method: 'PUT',
    headers: authHeaders(),
  })
  return data.data
}

export const uploadAvatar = async (id, file) => {
  const formData = new FormData()
  formData.append('avatar', file)

  const data = await apiRequest(`/users/${id}/avatar`, {
    method: 'PUT',
    headers: authHeaders(),
    body: formData,
  })
  return data.data
}
