<template>
  <div class="card shadow-sm mb-4">
    <div class="card-header bg-light d-flex justify-content-between align-items-center">
      <div>
        <h5 class="mb-0">Order: {{ order.id }}</h5>
        <small class="text-muted">Created at: {{ formatDate(order.createdAt) }}</small>
      </div>
      <span class="badge" :class="getStatusColor(order.status)">
        {{ order.status }}
      </span>
    </div>

    <div class="card-body">
      <!-- Order items -->
      <div v-for="item in order.items" :key="item.id">
        <OrderItem :item="item" />
      </div>

      <hr />

      <!-- Address, note, total -->
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <p class="mb-0"><strong>Address:</strong> {{ order.customerAddress }}</p>
          <p class="mb-0"><strong>Note:</strong> {{ order.note || 'No note' }}</p>
        </div>
        <div>
          <p class="fw-bold fs-5 mb-0">
            Total:
            <span class="text-primary">{{ formatCurrency(totalPrice) }}</span>
          </p>
        </div>
      </div>

      <!-- Pay button -->
      <div v-if="order.status === 'WaitingForPayment'" class="text-end mt-3">
        <button class="btn btn-success" @click="payOrder">Pay Now</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import OrderItem from './OrderItem.vue'
import { formatCurrency } from '@/utils/formatCurrency'
import { getStatusColor } from '@/utils/statusColor'
import { defineEmits } from 'vue'

const props = defineProps({
  order: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['payOrder'])

const formatDate = (dateStr) => {
  const date = new Date(dateStr)
  return date.toLocaleString('vi-VN')
}

const totalPrice = computed(() =>
  props.order.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
)

const payOrder = () => {
  emit('payOrder', props.order.id)
}
</script>
