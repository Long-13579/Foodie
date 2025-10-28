<template>
  <div class="container py-5">
    <h2 class="text-center mb-4">Your Cart</h2>

    <div class="row">
      <!-- 🛒 Cart Items Column -->
      <div class="col-lg-8 col-md-7">
        <div v-if="cart.length === 0" class="text-center text-muted py-4">
          <p>Your cart is empty.</p>
        </div>

        <div v-else>
          <CartItem v-for="item in cart" :key="item.id" :cart-item="item" @increase="increaseQuantity"
            @decrease="decreaseQuantity" @remove="removeItem" />
        </div>
      </div>

      <!-- 💰 Summary Column -->
      <div class="col-lg-4 col-md-5">
        <div class="card shadow-sm sticky-top" style="top: 90px;">
          <div class="card-body">
            <h5 class="card-title mb-3">Cart Summary</h5>

            <div class="d-flex justify-content-between mb-2">
              <span>Total Items:</span>
              <span>{{ totalItems }}</span>
            </div>

            <div class="d-flex justify-content-between mb-2">
              <span>Subtotal:</span>
              <span>{{ formatCurrency(totalPrice) }}</span>
            </div>

            <hr />

            <div class="d-flex justify-content-between mb-3">
              <strong>Total:</strong>
              <strong class="text-primary">{{ formatCurrency(totalPrice) }}</strong>
            </div>

            <button class="btn btn-success w-100" @click="checkout">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { formatCurrency } from '@/utils/formatCurrency'
import * as api from '@/api/cart'
import CartItem from '@/components/Carts/CartItem.vue'

const router = useRouter()
const cart = ref([])

// ✅ Load cart on mount
onMounted(async () => {
  try {
    const res = await api.getCart()
    cart.value = res.data
  } catch (err) {
    console.error('Failed to load cart', err)
  }
})

// ➕ Increase quantity
const increaseQuantity = async (item) => {
  item.quantity++
  await updateCartItem(item)
}

// ➖ Decrease quantity
const decreaseQuantity = async (item) => {
  if (item.quantity > 1) {
    item.quantity--
    await updateCartItem(item)
  }
}

// ❌ Remove item
const removeItem = async (item) => {
  cart.value = cart.value.filter(i => i.id !== item.id)
  await api.removeCartItem(item.id)
}

// 🔁 Update item on server
const updateCartItem = async (item) => {
  try {
    await api.updateCartItem(item.id, item.quantity)
  } catch (err) {
    console.error('Failed to update cart item', err)
  }
}

// 🧮 Computed values
const totalPrice = computed(() =>
  cart.value.reduce((sum, item) => sum + item.food.price * item.quantity, 0)
)

const totalItems = computed(() =>
  cart.value.reduce((sum, item) => sum + item.quantity, 0)
)

// 💳 Checkout
const checkout = () => {
  router.push({ name: 'checkout' })
}
</script>
