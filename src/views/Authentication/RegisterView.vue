<template>
  <div class="d-flex justify-content-center align-items-center vh-100 bg-light">
    <div class="card shadow-lg p-4" style="width: 100%; max-width: 450px;">
      <div class="text-center mb-3">
        <h3 class="fw-bold">Register</h3>
        <p class="text-muted">Create your account to get started.</p>
      </div>

      <form @submit.prevent="handleRegister">
        <!-- Display Name -->
        <div class="mb-3">
          <label for="userName" class="form-label">User Name</label>
          <input v-model="userName" type="text" class="form-control" id="userName" placeholder="Enter your user name"
            required />
          <div v-if="userName && !isValidUserName" class="text-danger small mt-1">
            Username must contain only letters and numbers
          </div>
        </div>

        <!-- Email -->
        <div class="mb-3">
          <label for="email" class="form-label">Email address</label>
          <input v-model="email" type="email" class="form-control" id="email" placeholder="Enter your email" required />
        </div>

        <!-- Phone Number -->
        <div class="mb-3">
          <label for="phoneNumber" class="form-label">Phone number</label>
          <input v-model="phoneNumber" type="tel" class="form-control" id="phoneNumber"
            placeholder="Enter your phone number" required />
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

        <!-- Confirm Password -->
        <div class="mb-3">
          <label for="confirmPassword" class="form-label">Confirm Password</label>
          <input v-model="confirmPassword" :type="showPassword ? 'text' : 'password'" class="form-control"
            id="confirmPassword" placeholder="Confirm your password" required />
          <div v-if="confirmPassword && confirmPassword !== password" class="text-danger small mt-1">
            Passwords do not match
          </div>
        </div>

        <!-- Error Message -->
        <div v-if="errorMessage" class="alert alert-danger py-2">
          {{ errorMessage }}
        </div>

        <!-- Success Message -->
        <div v-if="successMessage" class="alert alert-success py-2">
          {{ successMessage }}
        </div>

        <!-- Submit -->
        <button type="submit" class="btn btn-primary w-100" :disabled="isLoading || confirmPassword !== password">
          <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
          Register
        </button>
      </form>

      <!-- Footer -->
      <div class="text-center mt-3">
        <small class="text-muted">
          Already have an account?
          <RouterLink to="/login">Login</RouterLink>
        </small>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { register } from '@/api/authentication'

const router = useRouter()

// form fields
const userName = ref('')
const email = ref('')
const phoneNumber = ref('')
const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)

const isLoading = ref(false)
const isValidUserName = computed(() => /^[A-Za-z0-9]+$/.test(userName.value))
const errorMessage = ref('')
const successMessage = ref('')

const handleRegister = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  if (!isValidUserName.value) {
    errorMessage.value = 'Username must contain only letters and numbers'
    return
  }

  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Passwords do not match'
    return
  }

  isLoading.value = true

  try {
    const payload = {
      userName: userName.value,
      email: email.value,
      phoneNumber: phoneNumber.value,
      password: password.value
    }

    // Example: replace this URL with your backend endpoint
    const res = await register(payload)
    console.log(res.data)

    successMessage.value = 'Account created successfully! Redirecting to login...'
    setTimeout(() => router.push({ name: 'login' }), 1500)
  } catch (err) {
    errorMessage.value =
      err.response?.data?.message || 'Registration failed. Please try again.'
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
