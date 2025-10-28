import axios from './axios'

const base_url = '/api/customers'

export const getUserInfo = () => {
  return axios.get(`${base_url}/profile`)
}

export const updateUserInfo = (info) => {
  return axios.put(`${base_url}/update`, info)
}
