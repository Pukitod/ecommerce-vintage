or maybe <script setup>
import { reactive, computed, ref } from 'vue'
import ConfirmModal from '../ui/ConfirmModal.vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import axios from 'axios'

const store = useStore()
const router = useRouter()

const formData = reactive({
  fullName: '',
  username: '',
  email: '',
  profileImage: null,
  imagePreview: null,
  removeImage: false,
  hasNewImage: false,
})

const isLoading = reactive({
  update: false,
})

const userData = computed(() => {
  const users = store.state.auth.userLogin
  if (users && typeof users === 'object' && !users.firstname) {
    const firstKey = Object.keys(users)[0]
    return users[firstKey] || {}
  }
  return users || {}
})

const initializeForm = () => {
  if (userData.value.firstname) {
    formData.fullName = `${userData.value.firstname}` || ''
    formData.username = userData.value.username || ''
    formData.email = userData.value.email || ''
    formData.imagePreview = userData.value.imageLink || null
  }
}

const resizeFileToDataUrl = (file, maxWidth = 800, maxHeight = 800, quality = 0.75) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        let { width, height } = img
        const aspect = width / height
        if (width > maxWidth) {
          width = maxWidth
          height = Math.round(maxWidth / aspect)
        }
        if (height > maxHeight) {
          height = maxHeight
          width = Math.round(maxHeight * aspect)
        }
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, width, height)
        const dataUrl = canvas.toDataURL('image/jpeg', quality)
        resolve(dataUrl)
      }
      img.onerror = (err) => reject(err)
      img.src = e.target.result
    }
    reader.onerror = (err) => reject(err)
    reader.readAsDataURL(file)
  })
}

const handleImageUpload = async (event) => {
  const file = event.target.files[0]
  if (file) {
    formData.removeImage = false
    try {
      const resized = await resizeFileToDataUrl(file, 800, 800, 0.75)
      // store the resized data URL as the preview and mark as new image
      formData.imagePreview = resized
      formData.hasNewImage = true
      // clear raw File so we don't accidentally send File objects
      formData.profileImage = null
    } catch (err) {
      console.error('Image resize failed, falling back to original file read', err)
      formData.profileImage = file
      const reader = new FileReader()
      reader.onload = (e) => { formData.imagePreview = e.target.result; formData.hasNewImage = true }
      reader.readAsDataURL(file)
    }
  }
}

const fileToDataUrl = (file) => {
  return new Promise((resolve, reject) => {
    if (!file) return resolve(null)
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target.result)
    reader.onerror = (e) => reject(e)
    reader.readAsDataURL(file)
  })
}

const deleteImage = () => {
  formData.profileImage = null
  formData.imagePreview = null
  formData.removeImage = true
}

const updateProfile = async () => {
  isLoading.update = true
  try {
    const nameParts = (formData.fullName || '').trim().split(/\s+/)
    const firstname = nameParts.shift() || userData.value.firstname || ''
    const lastname = nameParts.join(' ') || userData.value.lastname || ''

    // Use resized data URL if we have a new image, otherwise keep existing link
    const imageLink = formData.removeImage
      ? null
      : formData.hasNewImage
      ? formData.imagePreview
      : userData.value.imageLink || null

    const updateData = {
      firstname,
      lastname,
      username: formData.username,
      email: formData.email,
      imageLink,
    }

    await store.dispatch('auth/updateUserProfile', updateData)

    // Reinitialize form from updated store data
    initializeForm()

    alert('Profile updated successfully!')
  } catch (err) {
    console.error('Update failed:', err)
    alert('Failed to update profile: ' + err.message)
  } finally {
    isLoading.update = false
  }
}

const showDeleteModal = ref(false)

const openDeleteModal = () => {
  showDeleteModal.value = true
}

const deleteAccountConfirmed = async () => {
  showDeleteModal.value = false
  isLoading.update = true
  try {
    await store.dispatch('auth/deleteAccount')
    alert('Account deleted successfully')
    router.push('/')
  } catch (err) {
    console.error('Delete account failed:', err)
    alert('Failed to delete account: ' + err.message)
  } finally {
    isLoading.update = false
  }
}

initializeForm()
</script>

<template>
  <div class="profile-details-wrapper mt-5">
    <div class="edit-profile-header">
      <p class=" text-secondary mt-3">Edit Profile</p>
    </div>
    
    <div class="profile-content">
      <!-- Redesigned photo section to match design -->
      <div class="photo-section">
        <div class="section-row">
          <label class="section-label">Photo</label>
          <div class="photo-controls">
            <div class="profile-avatar">
              <!-- Added placeholder for missing profile images -->
              <img 
                :src="formData.imagePreview || '/src/assets/default.png'" 
                alt="Profile" 
                class="avatar-img"
              />
            </div>
            <div class="controls-group">
              <label class="btn-choose">
                Choose
                <input type="file" accept="image/*" @change="handleImageUpload" style="display: none;">
              </label>
              <button @click="deleteImage" class="btn-delete-icon">
                <i class='bx  bx-trash fs-5'></i> 
              </button>
            </div>
            <small class="file-hint">JPG, JPEG or PNG, 1 MB max.</small>
          </div>
        </div>
      </div>

      <!-- Updated form fields with new styling -->
      <div class="form-section">
        <div class="form-row">
          <label class="form-label">Full name</label>
          <input 
            v-model="formData.fullName"
            type="text" 
            class="form-input"
            placeholder="Jack Daniel"
          />
        </div>

        <div class="form-row">
          <label class="form-label">Username</label>
          <input 
            v-model="formData.username"
            type="text" 
            class="form-input"
            placeholder="jackdaniel"
          />
        </div>

        <div class="form-row">
          <label class="form-label">Email</label>
          <input 
            v-model="formData.email"
            type="email" 
            class="form-input"
            placeholder="jack@email.com"
          />
        </div>
      </div>

      <!-- Added update profile button -->
      <div class="button-section">
        <button 
          @click="updateProfile"
          :disabled="isLoading.update"
          class="btn-update"
        >
          {{ isLoading.update ? 'Updating...' : 'Update Profile' }}
        </button>
        <button 
          @click="openDeleteModal"
          :disabled="isLoading.update"
          class="btn-delete-account"
        >
          {{ isLoading.update ? 'Deleting...' : 'Delete Account' }}
        </button>
      </div>
    </div>
    </div>

    <ConfirmModal
      :isOpen="showDeleteModal"
      title="Delete Account"
      message="Are you sure you want to delete your account? This action cannot be undone and will remove all your data including cart and wishlist items."
      confirmText="Delete"
      cancelText="Cancel"
      :danger="true"
      @confirm="deleteAccountConfirmed"
      @close="showDeleteModal = false"
    />

  </template>

  <style scoped>
.profile-details-wrapper {
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.edit-profile-header {
  padding: 3px 20px;
  border-bottom: 1px solid #f0f0f0;
}

.edit-profile-header h3 {
  margin: 0;
  color: #212529;
  font-size: 1.25rem;
}

.profile-content {
  padding: 2rem;
}

.photo-section {
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid #f0f0f0;
}

.section-row {
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
}

.section-label {
  min-width: 100px;
  font-weight: 600;
  color: #212529;
  margin-top: 0.5rem;
}

.photo-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 1;
}

.profile-avatar {
  flex-shrink: 0;
}

.avatar-img {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  background-color: #f0f0f0;
  border: 2px solid #e9ecef;
}

.controls-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-choose {
  padding: 0.5rem 1rem;
  background-color: #ffffff;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.2s;
  color: #495057;
}

.btn-choose:hover {
  border-color: #17a2b8;
  color: #17a2b8;
  background-color: #f8fbfc;
}

.btn-delete-icon {
  padding: 0.5rem 0.75rem;
  background-color: #ffffff;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  color: #dc3545;
  transition: all 0.2s;
  font-size: 0.875rem;
}

.btn-delete-icon:hover {
  border-color: #dc3545;
  color: #dc3545;
  background-color: #fff5f5;
}

.file-hint {
  color: #6c757d;
  font-size: 0.8rem;
  white-space: nowrap;
  margin-left: auto;
}

.form-section {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.form-row {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-weight: 600;
  color: #212529;
  font-size: 0.95rem;
}

.form-input {
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.95rem;
  background-color: #fafafa;
  color: #212529;
  transition: all 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: #17a2b8;
  background-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(23, 162, 184, 0.1);
}

.button-section {
  display: flex;
  gap: 1rem;
}

.btn-update {
  padding: 0.75rem 1.5rem;
  background-color: #17a2b8;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.95rem;
  transition: background-color 0.2s;
}

.btn-update:hover:not(:disabled) {
  background-color: #138496;
}

.btn-update:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-delete-account {
  padding: 0.75rem 1.5rem;
  background-color: #dc3545;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.95rem;
  transition: background-color 0.2s;
}

.btn-delete-account:hover:not(:disabled) {
  background-color: #c82333;
}

.btn-delete-account:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>

check on this