<template>
  <div class="container py-4">
    <h2 class="mb-4 text-center">Checkout</h2>

    <div class="row g-4">
      <!-- Left column: Cart items -->
      <div class="col-md-8">
        <div v-if="cart.length === 0" class="alert alert-info text-center">
          Your cart is empty.
        </div>

        <div v-else>
          <div v-for="item in cart" :key="item.id" class="card mb-3 shadow-sm border-0">
            <div class="row g-0 align-items-center">
              <div class="col-3">
                <img :src="getFullImageUrl(item.food.imageUrl)" class="img-fluid rounded-start object-fit-cover"
                  alt="food" />
              </div>
              <div class="col-9">
                <div class="card-body d-flex justify-content-between align-items-center">
                  <div>
                    <h5 class="card-title mb-1">{{ item.food.name }}</h5>
                    <p class="text-muted small mb-1">
                      {{ item.food.description }}
                    </p>
                    <p class="fw-semibold text-primary mb-0">
                      {{ formatCurrency(item.food.price) }} × {{ item.quantity }}
                    </p>
                  </div>
                  <p class="fw-bold mb-0">
                    {{ formatCurrency(item.food.price * item.quantity) }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right column: Summary -->
      <div class="col-md-4">
        <div class="card shadow-sm p-3 sticky-top" style="top: 90px;">
          <h5 class="card-title mb-3">Order Summary</h5>

          <div class="mb-2 d-flex justify-content-between">
            <span>Items:</span>
            <span>{{ cart.length }}</span>
          </div>
          <div class="mb-2 d-flex justify-content-between fw-semibold">
            <span>Total:</span>
            <span>{{ formatCurrency(totalPrice) }}</span>
          </div>

          <hr />

          <h6 class="mt-3 mb-2">Shipping Information</h6>
          <div v-if="user">
            <p class="mb-1"><strong>Email:</strong> {{ user.email }}</p>
            <p class="mb-1"><strong>Phone:</strong> {{ user.phoneNumber }}</p>
            <div class="mb-3">
              <label for="address" class="form-label fw-semibold">Address</label>
              <textarea id="address" v-model="shippingAddress" class="form-control" rows="2"
                placeholder="Enter your shipping address"></textarea>
            </div>

            <div class="mb-3">
              <label for="note" class="form-label fw-semibold">Note</label>
              <textarea id="note" v-model="orderNote" class="form-control" rows="2"
                placeholder="Add note for delivery (optional)"></textarea>
            </div>
          </div>
          <div v-else>
            <p class="text-muted small">Please log in to complete checkout.</p>
          </div>

          <button class="btn btn-primary w-100 mt-3" :disabled="cart.length === 0" @click="confirmOrder">
            Confirm Order
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { formatCurrency } from '@/utils/formatCurrency'
import { getFullImageUrl } from '@/api/food'
import * as api from '@/api/cart'
import { getUserInfo } from '@/api/user'
import { createOrder } from '@/api/order'
import { useToastStore } from '@/stores/useToastStore'
import { ToastType } from '@/enums/toastType'
import { useRouter } from 'vue-router'

const { showToast } = useToastStore()
const router = useRouter()

const user = ref({})
const cart = ref([])

const shippingAddress = ref('')
const orderNote = ref('')

// Fetch cart
onMounted(async () => {
  try {
    const res = await api.getCart()
    cart.value = res.data

    const userRes = await getUserInfo()
    user.value = userRes.data
    shippingAddress.value = user.value.address || ''
  } catch (err) {
    console.error('Failed to load cart', err)
    showToast('Failed to load cart', ToastType.DANGER)
  }
})

// Compute total price
const totalPrice = computed(() =>
  cart.value.reduce((sum, item) => sum + item.food.price * item.quantity, 0)
)

// Handle confirm order
const confirmOrder = async () => {
  if (!user.value) {
    alert('Please login to continue!')
    return
  }

  if (!shippingAddress.value) {
    alert('Please enter the shipping address to continue!')
    return
  }

  const order = {
    cartItemIds: getCartItemIds(),
    customerName: getCustomerName(),
    customerEmail: user.value.email,
    customerPhone: user.value.phoneNumber,
    customerAddress: shippingAddress.value,
    note: orderNote.value
  }

  try {
    await createOrder(order)
    router.push({ name: 'home' })
  } catch (err) {
    console.error('Failed to confirm order', err)
    showToast('Failed to place order.', ToastType.DANGER)
  }
}

const getCartItemIds = () => cart.value.map((cartItem) => cartItem.id)
const getCustomerName = () => user.value.firstName + user.value.lastName
</script>

<style scoped>
.object-fit-cover {
  object-fit: cover;
  height: 100%;
}
</style>
