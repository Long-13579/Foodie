import axios from './axios'

export const getAllFood = () => axios.get('/api/food')
export const getFoodByCategory = (categoryId) =>
  axios.get(`/api/food/by-category?categoryId=${categoryId}`)
export const getFullImageUrl = (imageUrl) => `${axios.defaults.baseURL}/images/${imageUrl}`
