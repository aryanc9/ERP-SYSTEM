import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'https://api.example.com',
  headers: { 'Content-Type': 'application/json' }
})

// interceptors can attach JWT
api.interceptors.request.use(config => {
  const token = localStorage.getItem('erp_token')
  if(token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default api