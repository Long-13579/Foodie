<template>
  <div class="container py-4">
    <h2 class="mb-4 text-center">My Orders</h2>

    <div v-if="isLoading" class="text-center text-muted my-5">
      Loading your orders...
    </div>

    <div v-else-if="orders.length === 0" class="alert alert-info text-center">
      You have no orders yet.
    </div>

    <div v-else>
      <OrderCard v-for="order in orders" :key="order.id" :order="order" @pay-order="payOrder" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import OrderCard from '@/components/Orders/OrderCard.vue'
import { getOrders } from '@/api/order'
import { getPayUrl } from '@/api/checkout'
import { useToastStore } from '@/stores/useToastStore'
import { ToastType } from '@/enums/toastType'

const { showToast } = useToastStore()

const orders = ref([])
const isLoading = ref(true)

onMounted(async () => {
  try {
    const res = await getOrders()
    orders.value = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  } catch (err) {
    console.error('Failed to load orders', err)
    showToast('Failed to load orders', ToastType.DANGER)
  } finally {
    isLoading.value = false
  }
})

const payOrder = async (orderId) => {
  try {
    const res = await getPayUrl(orderId)
    const { payUrl } = res.data
    window.location.href = payUrl
  } catch {
    console.log('Fail to create pay url')
    showToast('Fail to create pay url', ToastType.DANGER)
  }
}
</script>
