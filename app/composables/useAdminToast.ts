import { useState } from '#imports'

export interface ToastMessage {
  id: string
  title?: string
  message: string
  type: 'success' | 'error' | 'info' | 'warning'
  duration?: number
}

export const useAdminToast = () => {
  const toasts = useState<ToastMessage[]>('admin-toasts', () => [])

  const show = (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'success', title?: string, duration: number = 4000) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`
    const toast: ToastMessage = { id, message, type, title, duration }
    toasts.value.push(toast)

    if (duration > 0) {
      setTimeout(() => {
        remove(id)
      }, duration)
    }

    return id
  }

  const success = (message: string, title: string = 'Success') => show(message, 'success', title)
  const error = (message: string, title: string = 'Error') => show(message, 'error', title, 6000)
  const info = (message: string, title: string = 'Information') => show(message, 'info', title)
  const warning = (message: string, title: string = 'Warning') => show(message, 'warning', title, 5000)

  const remove = (id: string) => {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }

  const clear = () => {
    toasts.value = []
  }

  return {
    toasts,
    show,
    success,
    error,
    info,
    warning,
    remove,
    clear
  }
}

