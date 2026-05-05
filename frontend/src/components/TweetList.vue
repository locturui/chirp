<template>
  <div class="tweet-list">
    <div v-if="tweetsStore.isLoading && tweetsStore.tweets.length === 0" class="loading">
      Loading tweets...
    </div>

    <div v-else-if="tweetsStore.tweets.length === 0" class="empty">
      No tweets yet. Be the first to tweet!
    </div>

    <div v-else>
      <TweetItem
        v-for="tweet in tweetsStore.tweets"
        :key="tweet.id"
        :tweet="tweet"
      />

      <div v-if="tweetsStore.isLoading" class="loading-more">
        Loading more tweets...
      </div>

      <button
        v-if="!tweetsStore.isLoading && tweetsStore.tweets.length >= 10"
        @click="loadMore"
        class="load-more-btn"
      >
        Load More
      </button>
    </div>

    <div v-if="tweetsStore.error" class="error">
      Error: {{ tweetsStore.error }}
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

<style scoped>
.tweet-list {
  border: 1px solid #e1e8ed;
  border-radius: 8px;
  background: white;
}

.loading, .empty {
  padding: 2rem;
  text-align: center;
  color: #657786;
}

.loading-more {
  padding: 1rem;
  text-align: center;
  color: #657786;
  font-size: 0.9rem;
}

.load-more-btn {
  display: block;
  margin: 1rem auto;
  padding: 0.5rem 1rem;
  background: #1da1f2;
  color: white;
  border: none;
  border-radius: 20px;
  cursor: pointer;
}

.load-more-btn:hover {
  background: #1991db;
}

.error {
  padding: 1rem;
  color: red;
  text-align: center;
}
</style>