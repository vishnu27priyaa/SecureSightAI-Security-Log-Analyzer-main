const API_BASE = 'http://localhost:8000'

export const uploadCICIDS = async (file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  const response = await fetch(`${API_BASE}/upload/cicids`, {
    method: 'POST',
    body: formData
  })
  if (!response.ok) throw new Error('CICIDS upload failed')
  return response.json()
}

export const uploadHDFS = async (file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  const response = await fetch(`${API_BASE}/upload/hdfs`, {
    method: 'POST',
    body: formData
  })
  if (!response.ok) throw new Error('HDFS upload failed')
  return response.json()
}

export const trainNetworkModel = async (modelType: string) => {
  const response = await fetch(`${API_BASE}/train/network-model?model_type=${modelType}`, {
    method: 'POST'
  })
  return response.json()
}

export const trainAnomalyModel = async () => {
  const response = await fetch(`${API_BASE}/train/anomaly-model`, {
    method: 'POST'
  })
  return response.json()
}

export const predictNetworkThreat = async (file: File, modelType: string) => {
  const formData = new FormData()
  formData.append('file', file)
  const response = await fetch(`${API_BASE}/predict/network-threat?model_type=${modelType}`, {
    method: 'POST',
    body: formData
  })
  return response.json()
}

export const predictLogAnomaly = async (file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  const response = await fetch(`${API_BASE}/predict/log-anomaly`, {
    method: 'POST',
    body: formData
  })
  return response.json()
}

export const getDashboardStats = async () => {
  const response = await fetch(`${API_BASE}/dashboard/stats`)
  return response.json()
}

export const getAlerts = async () => {
  const response = await fetch(`${API_BASE}/alerts`)
  return response.json()
}
