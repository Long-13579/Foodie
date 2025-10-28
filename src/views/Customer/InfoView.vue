<template>
  <div class="container py-5">
    <h2 class="mb-4 text-center">My Profile</h2>

    <div class="card shadow-sm mx-auto" style="max-width: 600px;">
      <div class="card-body">
        <form @submit.prevent="updateProfile">
          <!-- ID (hidden / not displayed) -->
          <input type="hidden" v-model="profile.id" />

          <!-- Email -->
          <div class="mb-3">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" v-model="profile.email" disabled />
          </div>

          <!-- Phone -->
          <div class="mb-3">
            <label class="form-label">Phone Number</label>
            <input type="text" class="form-control" v-model="profile.phoneNumber" disabled />
          </div>

          <!-- First Name -->
          <div class="mb-3">
            <label class="form-label">First Name</label>
            <input type="text" class="form-control" v-model.trim="profile.firstName"
              placeholder="Enter your first name" />
          </div>

          <!-- Last Name -->
          <div class="mb-3">
            <label class="form-label">Last Name</label>
            <input type="text" class="form-control" v-model.trim="profile.lastName"
              placeholder="Enter your last name" />
          </div>

          <!-- Date of Birth -->
          <div class="mb-3">
            <label class="form-label">Date of Birth</label>
            <input type="date" class="form-control" v-model="profile.dateOfBirth" />
          </div>

          <!-- Address -->
          <div class="mb-3">
            <label class="form-label">Address</label>
            <textarea class="form-control" v-model="profile.address" placeholder="Enter your address"
              rows="3"></textarea>
          </div>

          <!-- Actions -->
          <div class="d-flex justify-content-end">
            <button type="submit" class="btn btn-primary">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getUserInfo, updateUserInfo } from '@/api/user'
import { useToastStore } from '@/stores/useToastStore'
import { ToastType } from '@/enums/toastType'

const { showToast } = useToastStore()

const profile = ref({
  id: '',
  firstName: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  dateOfBirth: null,
  address: ''
})

// Load current user profile
onMounted(async () => {
  try {
    const res = await getUserInfo()
    profile.value = res.data
  } catch (err) {
    console.error('Failed to load profile', err)
    showToast('Failed to load profile', ToastType.DANGER)
  }
})

// Update profile
const updateProfile = async () => {
  try {
    const payload = {
      firstName: profile.value.firstName,
      lastName: profile.value.lastName,
      dateOfBirth: profile.value.dateOfBirth,
      address: profile.value.address
    }

    await updateUserInfo(payload)
    showToast('Profile updated successfully!', ToastType.SUCCESS)
  } catch (err) {
    console.error('Failed to update profile', err)
    showToast('Failed to update profile.', ToastType.DANGER)
  }
}
</script>
