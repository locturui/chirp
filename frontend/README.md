# Chirp Frontend

A minimal Twitter-like frontend built with Vue 3, TypeScript, and Pinia.

## Features

- User registration and login
- JWT authentication
- Create and view tweets
- Delete tweets
- Responsive design

## Setup

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Start the development server:
   ```bash
   pnpm dev
   ```

3. Open your browser to `http://localhost:5173`

## Backend

Make sure the FastAPI backend is running on `http://localhost:8000` before using the frontend.

## Project Structure

```
src/
├── components/     # Reusable components
│   ├── Login.vue
│   ├── Register.vue
│   ├── TweetForm.vue
│   ├── TweetItem.vue
│   └── TweetList.vue
├── stores/         # Pinia stores
│   ├── auth.ts
│   └── tweets.ts
├── services/       # API services
│   └── api.ts
├── views/          # Page components
│   ├── Home.vue
│   ├── Login.vue
│   └── Register.vue
├── router/         # Vue Router configuration
└── main.ts         # App entry point
```

```sh
pnpm lint
```
