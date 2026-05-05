<template>
  <div class="home">
    <header class="header">
      <h1>Chirp</h1>
      <button @click="handleLogout" class="logout-btn">Logout</button>
    </header>

    <main class="main">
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

<style scoped>
.home {
  max-width: 600px;
  margin: 0 auto;
  min-height: 100vh;
  background: #f7f9fa;
}

.header {
  background: white;
  border-bottom: 1px solid #e1e8ed;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header h1 {
  color: #1da1f2;
  margin: 0;
}

.logout-btn {
  background: #e0245e;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  cursor: pointer;
}

.logout-btn:hover {
  background: #c91c47;
}

.main {
  padding: 1rem;
}
</style>
