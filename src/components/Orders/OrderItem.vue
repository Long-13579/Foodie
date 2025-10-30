<template>
  <div class="d-flex align-items-center mb-2 border-bottom pb-2">
    <img :src="getFullImageUrl(item.food.imageUrl)" class="rounded object-fit-cover me-3" alt="food" width="60"
      height="60" />
    <div class="flex-grow-1">
      <h6 class="mb-1">{{ item.food.name }}</h6>
      <small class="text-muted">{{ item.food.description }}</small>
      <div class="d-flex justify-content-between mt-1">
        <span class="text-primary fw-semibold">
          {{ formatCurrency(item.unitPrice) }} × {{ item.quantity }}
        </span>
        <span class="fw-bold">{{ formatCurrency(item.unitPrice * item.quantity) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getFullImageUrl } from '@/api/food'
import { formatCurrency } from '@/utils/formatCurrency'

defineProps({
  item: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.object-fit-cover {
  object-fit: cover;
}
</style>
