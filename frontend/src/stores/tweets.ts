import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { AxiosError } from 'axios'
import { tweetAPI, type Tweet } from '@/services/api'

export const useTweetsStore = defineStore('tweets', () => {
  const tweets = ref<Tweet[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const fetchTweets = async (skip = 0, limit = 10) => {
    isLoading.value = true
    error.value = null
    try {
      const newTweets = await tweetAPI.getTweets(skip, limit)
      if (skip === 0) {
        tweets.value = newTweets
      } else {
        tweets.value = [...tweets.value, ...newTweets]
      }
    } catch (err: unknown) {
      const axiosError = err as AxiosError<{ detail?: string }>
      error.value = axiosError.response?.data?.detail || 'Failed to fetch tweets'
    } finally {
      isLoading.value = false
    }
  }

  const createTweet = async (content: string) => {
    try {
      const newTweet = await tweetAPI.createTweet(content)
      tweets.value = [newTweet, ...tweets.value]
      return true
    } catch (err: unknown) {
      const axiosError = err as AxiosError<{ detail?: string }>
      error.value = axiosError.response?.data?.detail || 'Failed to create tweet'
      return false
    }
  }

  const deleteTweet = async (tweetId: number) => {
    try {
      await tweetAPI.deleteTweet(tweetId)
      tweets.value = tweets.value.filter(tweet => tweet.id !== tweetId)
      return true
    } catch (err: unknown) {
      const axiosError = err as AxiosError<{ detail?: string }>
      error.value = axiosError.response?.data?.detail || 'Failed to delete tweet'
      return false
    }
  }

  const clearTweets = () => {
    tweets.value = []
  }

  return {
    tweets,
    isLoading,
    error,
    fetchTweets,
    createTweet,
    deleteTweet,
    clearTweets,
  }
})