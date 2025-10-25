import axios from './axios'

const baseURL = '/api/food'

export const getAllFood = () => axios.get(baseURL)

export const getFoodByCategory = (categoryId) => {
  if (!categoryId) throw new Error('categoryId is required')
  return axios.get(`${baseURL}/by-category?categoryId=${categoryId}`)
}

export const getFoodDetail = (foodId) => {
  if (!foodId) throw new Error('foodId is required')
  return axios.get(`${baseURL}/${foodId}`)
}

export const getFullImageUrl = (imageUrl = 'foods/foodImage.png') =>
  `${axios.defaults.baseURL}/images/${imageUrl}`
