<template>
  <div class="tweet-form">
    <form @submit.prevent="handleSubmit" class="form">
      <textarea
        v-model="content"
        placeholder="What's happening?"
        maxlength="280"
        :disabled="tweetsStore.isLoading"
        class="tweet-input"
      ></textarea>
      <div class="form-footer">
        <span class="char-count">{{ content.length }}/280</span>
        <button
          type="submit"
          :disabled="!content.trim() || tweetsStore.isLoading"
          class="tweet-button"
        >
          {{ tweetsStore.isLoading ? 'Posting...' : 'Tweet' }}
        </button>
      </div>
    </form>
    <p v-if="tweetsStore.error" class="error">{{ tweetsStore.error }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTweetsStore } from '@/stores/tweets'

const tweetsStore = useTweetsStore()
const content = ref('')

const handleSubmit = async () => {
  if (!content.value.trim()) return

  const success = await tweetsStore.createTweet(content.value.trim())
  if (success) {
    content.value = ''
  }
}
</script>

<style scoped>
.tweet-form {
  border-bottom: 1px solid #e1e8ed;
  padding: 1rem;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.tweet-input {
  border: none;
  resize: none;
  font-size: 1.1rem;
  line-height: 1.4;
  min-height: 80px;
  outline: none;
}

.tweet-input::placeholder {
  color: #657786;
}

.form-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.char-count {
  color: #657786;
  font-size: 0.9rem;
}

.tweet-button {
  background: #1da1f2;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: bold;
  cursor: pointer;
}

.tweet-button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.error {
  color: red;
  font-size: 0.9rem;
  margin-top: 0.5rem;
}
</style>