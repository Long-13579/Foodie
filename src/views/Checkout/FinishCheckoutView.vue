<template>
  <div class="container py-5">
    <div class="card shadow-sm text-center p-4">
      <!-- Loading -->
      <div v-if="loading">
        <div class="spinner-border text-primary" role="status"></div>
        <p class="mt-3">Verifying your payment, please wait...</p>
      </div>

      <!-- Success -->
      <div v-else-if="success">
        <i class="bi bi-check-circle text-success" style="font-size: 3rem;"></i>
        <h3 class="mt-3">Payment Successful 🎉</h3>
        <p>Your order has been confirmed. Thank you for your purchase!</p>
        <button class="btn btn-primary mt-3" @click="goToOrders">
          View My Orders
        </button>
      </div>

      <!-- Failure -->
      <div v-else>
        <i class="bi bi-x-circle text-danger" style="font-size: 3rem;"></i>
        <h3 class="mt-3">Payment Failed 😢</h3>
        <p>Something went wrong with your payment. Please try again.</p>
        <button class="btn btn-outline-secondary mt-3" @click="goHome">
          Go Back Home
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { finishCheckout } from '@/api/checkout'

const route = useRoute()
const router = useRouter()

const loading = ref(true)
const success = ref(false)

const resultCode = Number(route.query.resultCode || route.params.resultCode)
const extraData = route.query.extraData || route.params.extraData

onMounted(async () => {
  try {
    if (resultCode === 0) {
      await finishCheckout(extraData)
      success.value = true
    }
  } catch (err) {
    console.error('Checkout verification failed', err)
    success.value = false
  } finally {
    loading.value = false
  }
})

// Navigation actions
const goToOrders = () => router.push({ name: 'order' })
const goHome = () => router.push({ name: 'home' })
</script>

<style scoped>
.container {
  max-width: 600px;
}
</style>
