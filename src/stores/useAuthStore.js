import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const userName = ref(localStorage.getItem('userName') || '')
  const token = ref(localStorage.getItem('token') || '')

  const isLoggedIn = computed(() => !!token.value)

  const setAuth = (newUserName, newToken) => {
    userName.value = newUserName
    token.value = newToken
    localStorage.setItem('userName', newUserName)
    localStorage.setItem('token', newToken)
  }

  const logout = () => {
    userName.value = ''
    token.value = ''
    localStorage.removeItem('userName')
    localStorage.removeItem('token')
  }

  return {
    userName,
    isLoggedIn,
    setAuth,
    logout,
  }
})
