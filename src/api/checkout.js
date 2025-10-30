import axios from './axios'

const baseURL = '/api/payment/momo'

export const getPayUrl = (orderId) => axios.get(`${baseURL}?orderId=${orderId}`)

export const finishCheckout = (extraData) => axios.put(`${baseURL}/finish?extraData=${extraData}`)
