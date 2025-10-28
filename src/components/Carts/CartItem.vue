<template>
  <div class="card mb-3 shadow-sm">
    <div class="row g-0 align-items-center">
      <!-- Image -->
      <div class="col-3">
        <img :src="getFullImageUrl(cartItem.food.imageUrl)" class="img-fluid rounded-start object-fit-cover"
          alt="food image" />
      </div>

      <!-- Info -->
      <div class="col-9">
        <div class="card-body d-flex justify-content-between align-items-center">
          <div>
            <h5 class="card-title mb-1">{{ cartItem.food.name }}</h5>
            <p class="card-text text-muted mb-1">
              {{ cartItem.food.description }}
            </p>
            <p class="mb-0 fw-semibold text-primary">
              {{ formatCurrency(cartItem.food.price) }}
            </p>
          </div>

          <!-- Quantity & Remove -->
          <div class="text-end">
            <div class="input-group input-group-sm mb-2">
              <button class="btn btn-outline-secondary" @click="$emit('decrease', cartItem)">
                -
              </button>
              <input type="text" class="form-control text-center" :value="cartItem.quantity" readonly
                style="width: 50px;" />
              <button class="btn btn-outline-secondary" @click="$emit('increase', cartItem)">
                +
              </button>
            </div>
            <button class="btn btn-sm btn-outline-danger" @click="$emit('remove', cartItem)">
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getFullImageUrl } from '@/api/food'
import { formatCurrency } from '@/utils/formatCurrency';

defineProps({
  cartItem: {
    type: Object,
    required: true
  }
})
</script>
