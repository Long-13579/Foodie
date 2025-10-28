import axios from './axios'

const baseURL = '/api/cart'

export const addToCart = (foodId, quantity) => axios.post(`${baseURL}/add`, { foodId, quantity })

export const updateCartItem = (cartItemId, quantity) =>
  axios.put(`${baseURL}/update`, { cartItemId, quantity })

export const removeCartItem = (cartItemId) => axios.delete(`${baseURL}/remove/${cartItemId}`)

export const getCart = () => axios.get(baseURL)
