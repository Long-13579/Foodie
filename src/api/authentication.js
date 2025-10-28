import axios from './axios'

const BASE_URL = '/api/auth'

export const login = (email, password) => {
  return axios.post(`${BASE_URL}/login`, { email, password })
}

export const register = (payload) => {
  return axios.post(`${BASE_URL}/customer-register`, payload)
}
