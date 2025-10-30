import axios from './axios'

const baseURL = '/api/order'

export const createOrder = (order) => axios.post(baseURL, order)

export const getOrders = () => axios.get(`${baseURL}/by-customerId`)
