<template>
  <div class="group px-4 py-4 border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
    <div class="flex gap-3">
      <!-- Avatar -->
      <div class="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 shrink-0 flex items-center justify-center text-white font-bold text-sm select-none">
        {{ tweet.username.charAt(0).toUpperCase() }}
      </div>

      <div class="flex-1 min-w-0">
        <!-- Header -->
        <div class="flex items-baseline gap-2 flex-wrap">
          <span class="font-semibold text-white text-sm">@{{ tweet.username }}</span>
          <span class="text-slate-500 text-xs">·</span>
          <span class="text-slate-500 text-xs">{{ formatDate(tweet.created_at) }}</span>
        </div>

        <!-- Content -->
        <p class="mt-1 text-slate-200 text-sm leading-relaxed break-words">{{ tweet.content }}</p>

        <!-- Actions row -->
        <div class="mt-2 flex items-center gap-4">
          <button
            v-if="canDelete"
            @click="handleDelete"
            class="flex items-center gap-1.5 text-xs text-slate-500 hover:text-rose-400 transition-colors group/del"
          >
            <svg class="w-3.5 h-3.5 group-hover/del:scale-110 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"/>
            </svg>
            Delete
          </button>
        </div>
      </div>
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
  if (confirm('Delete this post?')) {
    await tweetsStore.deleteTweet(props.tweet.id)
  }
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m`
  if (hours < 24) return `${hours}h`
  if (days < 7) return `${days}d`
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}
</script>
