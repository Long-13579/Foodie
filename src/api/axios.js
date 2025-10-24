import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: 'https://localhost:7219',
  timeout: 10000,
})

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log(error)
    return Promise.reject(error)
  },
)

export default axiosInstance
