import { apiRequest, authHeaders } from './api.js'

export const submitComplaint = async (complaintData) => {
  const formData = new FormData()
  formData.append('binLocation', complaintData.binLocation)
  formData.append('description', complaintData.description)
  formData.append('priority', complaintData.priority)

  if (complaintData.image) {
    formData.append('photo', complaintData.image)
  }

  const data = await apiRequest('/complaints', {
    method: 'POST',
    headers: authHeaders(),
    body: formData,
  })

  return data.complaint
}

export const getComplaints = async () => {
  const data = await apiRequest('/complaints', { headers: authHeaders() })
  return data.complaints
}

export const getComplaintById = async (id) => {
  const data = await apiRequest(`/complaints/${id}`, { headers: authHeaders() })
  return data.complaint
}
