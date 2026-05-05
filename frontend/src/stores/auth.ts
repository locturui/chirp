import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { AxiosError } from 'axios'
import { authAPI, type User, type LoginData, type RegisterData } from '@/services/api'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('token'))
  const user = ref<User | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => !!token.value)

  const setToken = (newToken: string) => {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  const clearToken = () => {
    token.value = null
    user.value = null
    localStorage.removeItem('token')
  }

  const login = async (credentials: LoginData) => {
    isLoading.value = true
    error.value = null
    try {
      const response = await authAPI.login(credentials)
      setToken(response.access_token)
      const currentUser = await authAPI.getCurrentUser()
      user.value = currentUser
      return true
    } catch (err: unknown) {
      const axiosError = err as AxiosError<{ detail?: string }>
      error.value = axiosError.response?.data?.detail || 'Login failed'
      return false
    } finally {
      isLoading.value = false
    }
  }

  const register = async (userData: RegisterData) => {
    isLoading.value = true
    error.value = null
    try {
      const newUser = await authAPI.register(userData)
      user.value = newUser
      return true
    } catch (err: unknown) {
      const axiosError = err as AxiosError<{ detail?: string }>
      error.value = axiosError.response?.data?.detail || 'Registration failed'
      return false
    } finally {
      isLoading.value = false
    }
  }

  const logout = () => {
    clearToken()
  }

  const fetchCurrentUser = async () => {
    if (!token.value) return
    try {
      const currentUser = await authAPI.getCurrentUser()
      user.value = currentUser
    } catch (err) {
      clearToken()
    }
  }

  const initializeAuth = () => {
    const savedToken = localStorage.getItem('token')
    if (savedToken) {
      token.value = savedToken
      fetchCurrentUser()
    }
  }

  return {
    token,
    user,
    isLoading,
    error,
    isAuthenticated,
    login,
    register,
    logout,
    initializeAuth,
  }
})
