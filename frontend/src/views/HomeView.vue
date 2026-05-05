<template>
  <div class="min-h-screen bg-slate-900">
    <!-- Sticky header -->
    <header class="sticky top-0 z-10 backdrop-blur-md bg-slate-900/80 border-b border-slate-700/50">
      <div class="max-w-xl mx-auto px-4 h-14 flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center shadow-sm shadow-sky-500/30">
            <svg class="w-4.5 h-4.5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </div>
          <span class="text-white font-bold text-lg tracking-tight">Chirp</span>
        </div>

        <div class="flex items-center gap-3">
          <span class="hidden sm:block text-sm text-slate-400">@{{ authStore.user?.username }}</span>
          <button
            @click="handleLogout"
            class="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium text-slate-300 hover:text-white border border-slate-600/50 hover:border-slate-500 hover:bg-slate-700/50 transition"
          >
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"/>
            </svg>
            Logout
          </button>
        </div>
      </div>
    </header>

    <main class="max-w-xl mx-auto">
      <TweetForm />
      <TweetList />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import TweetForm from '@/components/TweetForm.vue'
import TweetList from '@/components/TweetList.vue'

const router = useRouter()
const authStore = useAuthStore()

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>
