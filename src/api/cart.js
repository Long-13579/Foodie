import axios from './axios'

const baseURL = '/api/cart'

export const addToCart = (foodId, quantity) => {
  return axios.post(`${baseURL}/add`, { foodId, quantity })
}
