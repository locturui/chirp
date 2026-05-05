import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export interface User {
  id: number
  username: string
  email: string
  created_at: string
}

export interface Tweet {
  id: number
  content: string
  user_id: number
  username: string
  created_at: string
}

export interface LoginData {
  username: string
  password: string
}

export interface RegisterData {
  username: string
  email: string
  password: string
}

export interface TokenResponse {
  access_token: string
  token_type: string
}

export const authAPI = {
  login: async (data: LoginData): Promise<TokenResponse> => {
    const formData = new FormData()
    formData.append('username', data.username)
    formData.append('password', data.password)
    const response = await api.post('/users/login', formData)
    return response.data
  },

  register: async (data: RegisterData): Promise<User> => {
    const response = await api.post('/users/register', data)
    return response.data
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await api.get('/users/me')
    return response.data
  },
}

export const tweetAPI = {
  getTweets: async (skip = 0, limit = 10): Promise<Tweet[]> => {
    const response = await api.get(`/tweets?skip=${skip}&limit=${limit}`)
    return response.data
  },

  createTweet: async (content: string): Promise<Tweet> => {
    const response = await api.post('/tweets', { content })
    return response.data
  },

  deleteTweet: async (tweetId: number): Promise<void> => {
    await api.delete(`/tweets/${tweetId}`)
  },
}

export default api
