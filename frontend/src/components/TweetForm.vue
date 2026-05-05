<template>
  <div class="border-b border-slate-700/50 px-4 py-4">
    <form @submit.prevent="handleSubmit">
      <div class="flex gap-3">
        <!-- Avatar placeholder -->
        <div class="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 shrink-0 flex items-center justify-center text-white font-bold text-sm select-none">
          {{ authStore.user?.username?.charAt(0).toUpperCase() ?? '?' }}
        </div>

        <div class="flex-1 space-y-3">
          <textarea
            v-model="content"
            placeholder="What's happening?"
            maxlength="280"
            rows="3"
            :disabled="tweetsStore.isLoading"
            class="w-full bg-transparent text-white text-lg placeholder-slate-500 resize-none focus:outline-none disabled:opacity-50"
          ></textarea>

          <div class="flex items-center justify-between pt-2 border-t border-slate-700/50">
            <!-- Char counter with ring -->
            <div class="flex items-center gap-2">
              <div class="relative w-8 h-8">
                <svg class="w-8 h-8 -rotate-90" viewBox="0 0 32 32">
                  <circle cx="16" cy="16" r="13" fill="none" stroke="#334155" stroke-width="3"/>
                  <circle
                    cx="16" cy="16" r="13"
                    fill="none"
                    :stroke="content.length > 260 ? (content.length > 275 ? '#f43f5e' : '#f59e0b') : '#0ea5e9'"
                    stroke-width="3"
                    stroke-linecap="round"
                    :stroke-dasharray="`${(content.length / 280) * 81.7} 81.7`"
                    class="transition-all duration-150"
                  />
                </svg>
                <span v-if="content.length > 260" class="absolute inset-0 flex items-center justify-center text-[9px] font-bold" :class="content.length > 275 ? 'text-rose-400' : 'text-amber-400'">
                  {{ 280 - content.length }}
                </span>
              </div>
            </div>

            <button
              type="submit"
              :disabled="!content.trim() || tweetsStore.isLoading"
              class="px-5 py-2 rounded-full bg-sky-500 hover:bg-sky-400 text-white text-sm font-bold transition shadow-md shadow-sky-500/20 disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
            >
              <span v-if="tweetsStore.isLoading" class="flex items-center gap-1.5">
                <svg class="animate-spin w-3.5 h-3.5" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Posting…
              </span>
              <span v-else>Post</span>
            </button>
          </div>
        </div>
      </div>

      <div v-if="tweetsStore.error" class="mt-3 flex items-center gap-2 px-3 py-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm">
        <svg class="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clip-rule="evenodd"/>
        </svg>
        {{ tweetsStore.error }}
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTweetsStore } from '@/stores/tweets'
import { useAuthStore } from '@/stores/auth'

const tweetsStore = useTweetsStore()
const authStore = useAuthStore()
const content = ref('')

const handleSubmit = async () => {
  if (!content.value.trim()) return
  const success = await tweetsStore.createTweet(content.value.trim())
  if (success) {
    content.value = ''
  }
}
</script>
