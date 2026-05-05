<template>
  <div class="tweet-item">
    <div class="tweet-header">
      <span class="username">@{{ tweet.username }}</span>
      <span class="timestamp">{{ formatDate(tweet.created_at) }}</span>
    </div>
    <div class="tweet-content">
      {{ tweet.content }}
    </div>
    <div class="tweet-actions">
      <button @click="handleDelete" v-if="canDelete" class="delete-btn">
        Delete
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useTweetsStore } from '@/stores/tweets'
import type { Tweet } from '@/services/api'

interface Props {
  tweet: Tweet
}

const props = defineProps<Props>()

const authStore = useAuthStore()
const tweetsStore = useTweetsStore()

const canDelete = computed(() => {
  return authStore.isAuthenticated && authStore.user?.id === props.tweet.user_id
})

const handleDelete = async () => {
  if (confirm('Are you sure you want to delete this tweet?')) {
    await tweetsStore.deleteTweet(props.tweet.id)
  }
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}
</script>

<style scoped>
.tweet-item {
  border-bottom: 1px solid #e1e8ed;
  padding: 1rem;
}

.tweet-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.username {
  font-weight: bold;
  color: #1da1f2;
}

.timestamp {
  color: #657786;
  font-size: 0.9rem;
}

.tweet-content {
  margin-bottom: 0.5rem;
  line-height: 1.4;
}

.tweet-actions {
  display: flex;
  gap: 1rem;
}

.delete-btn {
  background: #e0245e;
  color: white;
  border: none;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  cursor: pointer;
}

.delete-btn:hover {
  background: #c91c47;
}
</style>
