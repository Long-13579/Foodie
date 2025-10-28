<template>
  <div class="d-flex justify-content-center align-items-center vh-100 bg-light">
    <div class="card shadow-lg p-4" style="width: 100%; max-width: 400px;">
      <div class="text-center mb-3">
        <h3 class="fw-bold">Login</h3>
        <p class="text-muted">Welcome back! Please login to your account.</p>
      </div>

      <form @submit.prevent="handleLogin">
        <!-- Email -->
        <div class="mb-3">
          <label for="email" class="form-label">Email address</label>
          <input v-model="email" type="email" class="form-control" id="email" placeholder="Enter your email" required />
        </div>

        <!-- Password -->
        <div class="mb-3">
          <label for="password" class="form-label">Password</label>
          <div class="input-group">
            <input v-model="password" :type="showPassword ? 'text' : 'password'" class="form-control" id="password"
              placeholder="Enter your password" required />
            <button type="button" class="btn btn-outline-secondary" @click="showPassword = !showPassword">
              <i :class="showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
            </button>
          </div>
        </div>

        <!-- Error Message -->
        <div v-if="errorMessage" class="alert alert-danger py-2">
          {{ errorMessage }}
        </div>

        <!-- Submit Button -->
        <button type="submit" class="btn btn-primary w-100" :disabled="isLoading">
          <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
          Login
        </button>
      </form>

      <!-- Footer -->
      <div class="text-center mt-3">
        <small class="text-muted">
          Don’t have an account?
          <RouterLink to="#">Register</RouterLink>
        </small>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'
import { login } from '@/api/authentication'

const router = useRouter()
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')

const { setAuth } = useAuthStore()

const handleLogin = async () => {
  errorMessage.value = ''
  isLoading.value = true

  try {
    const res = await login(email.value, password.value)

    const { userName, token } = res.data
    setAuth(userName, token)

    router.push({ name: 'home' })
  } catch (error) {
    errorMessage.value = error.response?.data?.[0]?.description || 'Something went wrong.'
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.vh-100 {
  height: 100vh;
}
</style>
