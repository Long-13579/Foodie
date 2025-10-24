import axios from './axios'

export const getAllFood = () => axios.get('/api/food')
export const getFullImageUrl = (imageUrl) => `${axios.defaults.baseURL}/images/${imageUrl}`
