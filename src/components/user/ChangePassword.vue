<script setup>
import { reactive, ref } from 'vue'
import axios from 'axios'
import Cookies from "js-cookie"

const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
})

const isLoading = ref(false)
const showPassword = reactive({
  old: false,
  new: false,
  confirm: false,
})

const togglePasswordVisibility = (field) => {
  showPassword[field] = !showPassword[field]
}

const validatePasswords = () => {
  if (!passwordForm.oldPassword) {
    alert('Please enter your old password')
    return false
  }
  if (!passwordForm.newPassword) {
    alert('Please enter a new password')
    return false
  }
  if (passwordForm.newPassword.length < 6) {
    alert('New password must be at least 6 characters')
    return false
  }
  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    alert('New password and confirmation do not match')
    return false
  }
  return true
}
const changePassword = async () => {
  if (!validatePasswords()) return

  isLoading.value = true

  try {
    const APIkey = "AIzaSyCCYosUYEc2j2oDpFv2arrkdshdqK7M0Yw"
    const url = "https://identitytoolkit.googleapis.com/v1/accounts:update?key="

    // 🔥 ✔ The REAL token source
    const token = Cookies.get("jwt")
    console.log("TOKEN:", token)

    if (!token) {
      alert("You must login first.")
      return
    }

    const res = await axios.post(url + APIkey, {
      idToken: token,
      password: passwordForm.newPassword,
      returnSecureToken: true,
    })

    // 🔥 Firebase returns NEW idToken after password change — update it
    Cookies.set("jwt", res.data.idToken, { expires: 7 })

    alert("Password changed successfully!")
    resetForm()

  } catch (err) {
    console.error("CHANGE PASSWORD ERROR:", err.response?.data || err.message)

    const msg = err.response?.data?.error?.message

    if (msg === "TOKEN_EXPIRED") {
      alert("Session expired — please login again.")
    } else {
      alert("Failed to change password.\n" + msg)
    }

  } finally {
    isLoading.value = false
  }
}


const resetForm = () => {
  passwordForm.oldPassword = ''
  passwordForm.newPassword = ''
  passwordForm.confirmPassword = ''
}
</script>

<template>
  <div class="change-password-wrapper mt-5">
    <div class="password-header ">
      <p class=" text-secondary mt-3">Change Password</p>
    </div>
    
    <div class="password-content">
      <!-- Redesigned password form with improved styling -->
      <div class="form-section">
        <div class="form-row">
          <label class="form-label">Old Password</label>
          <div class="password-input">
            <input 
              v-model="passwordForm.oldPassword"
              :type="showPassword.old ? 'text' : 'password'"
              class="form-input"
              placeholder="Old password"
            />
          <button 
            type="button"
            @click="togglePasswordVisibility('old')"
            class="eye-toggle"
          >
            <i :class="showPassword.old ? 'bi bi-eye' : 'bi bi-eye-slash'"></i>
          </button>
          </div>
        </div>

        <div class="form-row">
          <label class="form-label">New Password</label>
          <div class="password-input">
            <input 
              v-model="passwordForm.newPassword"
              :type="showPassword.new ? 'text' : 'password'"
              class="form-input"
              placeholder="New password"
            />
            <button 
              type="button"
              @click="togglePasswordVisibility('new')"
              class="eye-toggle"
            >
              <i :class="showPassword.new ? 'bi bi-eye' : 'bi bi-eye-slash'"></i>
            </button>
          </div>
        </div>

        <div class="form-row">
          <label class="form-label">Confirmation New Password</label>
          <div class="password-input">
            <input 
              v-model="passwordForm.confirmPassword"
              :type="showPassword.confirm ? 'text' : 'password'"
              class="form-input"
              placeholder="Confirmation password"
            />
            <button 
              type="button"
              @click="togglePasswordVisibility('confirm')"
              class="eye-toggle"
            >
              <i :class="showPassword.confirm ? 'bi bi-eye' : 'bi bi-eye-slash'"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Updated button styling -->
      <div class="button-section">
        <button 
          @click="changePassword"
          :disabled="isLoading"
          class="btn-save"
        >
          {{ isLoading ? 'Saving...' : 'Save Changes' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>

.change-password-wrapper {
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.password-header {
  padding: 3px 20px;
  border-bottom: 1px solid #f0f0f0;
}

.password-header h3 {
  margin: 0;
  color: #212529;
  font-size: 1.25rem;
}

.password-content {
  padding: 2rem;
  max-width: 600px;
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

.password-input {
  position: relative;
  display: flex;
  align-items: center;
}

.form-input {
  width: 100%;
  padding: 0.75rem 2.5rem 0.75rem 1rem;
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

.eye-toggle {
  position: absolute;
  right: 0.75rem;
  background: none;
  border: none;
  cursor: pointer;
  color: #6c757d;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  transition: color 0.2s;
}

.eye-toggle:hover {
  color: #495057;
}

.button-section {
  display: flex;
  gap: 1rem;
}

.btn-save {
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

.btn-save:hover:not(:disabled) {
  background-color: #138496;
}

.btn-save:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
