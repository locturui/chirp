<template>
  <div>
    <!-- Loading skeleton -->
    <div v-if="tweetsStore.isLoading && tweetsStore.tweets.length === 0" class="space-y-0">
      <div v-for="i in 5" :key="i" class="px-4 py-4 border-b border-slate-700/50 animate-pulse">
        <div class="flex gap-3">
          <div class="w-10 h-10 rounded-full bg-slate-700 shrink-0"></div>
          <div class="flex-1 space-y-2 pt-1">
            <div class="h-3 bg-slate-700 rounded-full w-28"></div>
            <div class="h-3 bg-slate-700 rounded-full w-full"></div>
            <div class="h-3 bg-slate-700 rounded-full w-3/4"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty state -->
    <div v-else-if="tweetsStore.tweets.length === 0" class="flex flex-col items-center justify-center py-20 text-center px-4">
      <div class="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mb-4">
        <svg class="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"/>
        </svg>
      </div>
      <p class="text-white font-semibold">Nothing here yet</p>
      <p class="text-slate-500 text-sm mt-1">Be the first to post something!</p>
    </div>

    <!-- Tweet list -->
    <div v-else>
      <TweetItem
        v-for="tweet in tweetsStore.tweets"
        :key="tweet.id"
        :tweet="tweet"
      />

      <!-- Loading more -->
      <div v-if="tweetsStore.isLoading" class="flex justify-center py-6">
        <svg class="animate-spin w-5 h-5 text-sky-500" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
        </svg>
      </div>

      <!-- Load more button -->
      <div v-if="!tweetsStore.isLoading && tweetsStore.tweets.length >= 10" class="flex justify-center py-5">
        <button
          @click="loadMore"
          class="px-6 py-2 rounded-full text-sm font-medium text-sky-400 border border-sky-500/30 hover:bg-sky-500/10 hover:border-sky-500/60 transition"
        >
          Load more posts
        </button>
      </div>
    </div>

    <!-- Error -->
    <div v-if="tweetsStore.error" class="mx-4 my-4 flex items-center gap-2 px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm">
      <svg class="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clip-rule="evenodd"/>
      </svg>
      {{ tweetsStore.error }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import TweetItem from './TweetItem.vue'
import { useTweetsStore } from '@/stores/tweets'

const tweetsStore = useTweetsStore()

onMounted(() => {
  tweetsStore.fetchTweets()
})

const loadMore = () => {
  const skip = tweetsStore.tweets.length
  tweetsStore.fetchTweets(skip, 10)
}
</script>
