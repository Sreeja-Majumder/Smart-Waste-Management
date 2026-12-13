import { apiRequest, authHeaders } from './api.js'

export const updateUser = async (id, userData) => {
  const data = await apiRequest(`/users/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(userData),
  })
  return data.data
}
