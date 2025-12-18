<template>
  <div class="min-vh-100 bg-light d-flex justify-content-center py-5">
    <div class="bg-white rounded-lg shadow p-5" style="max-width: 500px; width: 100%;">

      <!-- Header -->
      <div class="text-start mb-4">
        <h4 class="fw-bold">Sign up</h4>
        <p class="text-muted">Enter your details below</p>
      </div>

      <!-- Success Modal -->
      <SuccessModal
        :isOpen="registrationSuccess"
        icon="paper-plane"
        title="Successfully Register"
        description="Thank you for register at vintage. Start find your favorite pre-loved product here."
        primaryButtonText="Go to Home Page"
        @primary="goHome"
        @close="closeSuccessModal"
      />

      <!-- Error Alert -->
      <div v-if="localError" class="alert alert-danger alert-dismissible fade show" role="alert">
        {{ localError }}
        <button type="button" class="btn-close" @click="localError = ''" aria-label="Close"></button>
      </div>

      <!-- Form -->
      <form @submit.prevent="register" class="space-y-3">

        <!-- Full Name -->
        <div class="mb-3">
          <base-input
            type="text"
            identity="firstname"
            placeholder="Enter your firstname"
            label="Full name"
            v-model="signupData.firstname"
            :disabled="store.state.auth.loading"
          />
        </div>

        <!-- Username -->
        <div class="mb-3">
          <base-input
            type="text"
            identity="username"
            placeholder="Enter your username"
            label="Username"
            v-model="signupData.username"
            :disabled="store.state.auth.loading"
          />
        </div>

        <!-- Email -->
        <div class="mb-3">
          <base-input
            type="email"
            identity="email"
            placeholder="Enter your email"
            label="Email"
            v-model="signupData.email"
            :disabled="store.state.auth.loading"
          />
        </div>

        <!-- Password -->
        <div class="mb-3 position-relative">
          <base-input
            :type="showPassword ? 'text' : 'password'"
            identity="password"
            placeholder="Enter your password"
            label="Password"
            v-model="signupData.password"
            @keyInput="passwordCheck"
            :disabled="store.state.auth.loading"
          />

          <button
            type="button"
            class="position-absolute top-50 end-0 translate-middle-y border-0 bg-transparent p-0"
            @click="showPassword = !showPassword"
          >
            <i v-if="!showPassword" class="fa-solid fa-eye"></i>
            <i v-else class="fa-solid fa-eye-slash"></i>
          </button>

          <p class="text-danger mt-1 small" :style="{ display: passwordStatusDisplay }">
            The password field must be at least 8 characters
          </p>
        </div>

        <!-- Confirmation Password -->
        <div class="mb-3 position-relative">
          <base-input
            :type="showConfirmPassword ? 'text' : 'password'"
            identity="confirmationPassword"
            placeholder="Confirm password"
            label="Confirmation Password"
            v-model="signupData.confirmationPassword"
            @keyInput="confirmationPasswordCheck"
            :disabled="store.state.auth.loading"
          />

          <button
            type="button"
            class="position-absolute top-50 end-0 translate-middle-y border-0 bg-transparent p-0"
            @click="showConfirmPassword = !showConfirmPassword"
          >
            <i v-if="!showConfirmPassword" class="fa-solid fa-eye"></i>
            <i v-else class="fa-solid fa-eye-slash"></i>
          </button>

          <p class="text-danger mt-1 small" :style="{ display: confirmPasswordDoesNotMatch }">
            The password confirmation does not match
          </p>
          <p class="text-success mt-1 small" :style="{ display: confirmPasswordDoesMatch }">
            The password confirmation does match
          </p>
        </div>

        <!-- Terms -->
        <div class="form-check mb-3">
          <input
            class="form-check-input"
            type="checkbox"
            id="terms"
            v-model="signupData.agreeTerms"
            :disabled="store.state.auth.loading"
          />
          <label class="form-check-label" for="terms">
            By signing up, I agree to
            <a href="#" class="text-primary">Terms & Conditions</a> and
            <a href="#" class="text-primary">Privacy Policy</a>.
          </label>
        </div>

        <!-- Submit Button -->
        <div class="mb-3">
          <base-button 
            type="submit"
            class="w-100 btn-primary py-2"
            :label="store.state.auth.loading ? 'Signing up...' : 'Sign up'"
            :disabled="store.state.auth.loading"
          />
        </div>
      </form>

      <!-- Login Link -->
      <div class="text-center mt-3">
        <p class="mb-0 fw-semibold">
          Already have an account?
          <router-link to="/login" class="text-primary text-decoration-none">
            Login
          </router-link>
        </p>
      </div>

    </div>
  </div>
</template>


<script setup>
import BaseInput from "../ui/BaseInput.vue";
import BaseButton from "../ui/BaseButton.vue";
import SuccessModal from "../modals/SuccessModal.vue";
import { reactive, ref } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";

const store = useStore();
const router = useRouter();

const localError = ref("");
const registrationSuccess = ref(false);

const signupData = reactive({
  firstname: "",
  username: "",
  email: "",
  password: "",
  confirmationPassword: "",
  agreeTerms: false,
  imageLink: null,
});

const showPassword = ref(false);
const showConfirmPassword = ref(false);

// Error display
const passwordStatusDisplay = ref("none");
const confirmPasswordDoesNotMatch = ref("none");
const confirmPasswordDoesMatch = ref("none");

const passwordCheck = () => {
  passwordStatusDisplay.value =
    signupData.password.length < 8 ? "block" : "none";
};

const confirmationPasswordCheck = () => {
  if (!signupData.confirmationPassword) {
    confirmPasswordDoesNotMatch.value = "none";
    confirmPasswordDoesMatch.value = "none";
    return;
  }

  if (signupData.password !== signupData.confirmationPassword) {
    confirmPasswordDoesNotMatch.value = "block";
    confirmPasswordDoesMatch.value = "none";
  } else {
    confirmPasswordDoesNotMatch.value = "none";
    confirmPasswordDoesMatch.value = "block";
  }
};
const register = async () => {
  localError.value = "";

  if (
    signupData.password.length < 8 ||
    signupData.password !== signupData.confirmationPassword
  ) {
    confirmPasswordDoesNotMatch.value = "block";
    confirmPasswordDoesMatch.value = "none";
    return;
  }

  if (!signupData.agreeTerms) {
    localError.value = "You must agree to the terms and conditions.";
    return;
  }

  signupData.imageLink = signupData.imageLink || "/src/assets/default.png";

  try {
    const result = await store.dispatch("auth/getRegisterData", signupData);

    // ✔ REGISTER SUCCESS — SHOW MODAL
    registrationSuccess.value = true;

  } catch (err) {
    localError.value =
      store.state.auth.error || "Registration failed. Please try again.";
  }
};

const closeSuccessModal = () => {
  registrationSuccess.value = false;
};

const goHome = () => {
  router.push("/login");
};
</script>


<style scoped>
input::placeholder {
  color: #6c757d;
}
</style>
