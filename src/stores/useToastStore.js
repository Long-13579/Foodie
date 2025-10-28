import { ToastType } from '@/enums/toastType'
import { defineStore } from 'pinia'
import { reactive } from 'vue'

export const useToastStore = defineStore('toast', () => {
  const toasts = reactive([])

  const showToast = (message, type = ToastType.PRIMARY, duration = 3000) => {
    const id = Date.now()
    toasts.push({ id, type, message })
    setTimeout(() => removeToast(id), duration)
  }

  const removeToast = (toastId) => {
    const index = toasts.findIndex((t) => t.id === toastId)
    if (index !== -1) toasts.splice(index, 1)
  }

  return { toasts, showToast, removeToast }
})
