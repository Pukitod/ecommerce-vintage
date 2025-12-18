<template>
  <div class="min-vh-100 bg-light d-flex justify-content-center py-5">
    <div class="bg-white rounded-lg shadow p-5" style="max-width: 500px; width: 100%;">
      <!-- Header -->
      <div class="text-start mb-4">
        <h4 class="fw-bold">Sign up</h4>
        <p class="text-muted">Enter your details below</p>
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
          />
          <button
            type="button"
            class="position-absolute top-50 end-0 translate-middle-y border-0 bg-transparent p-0"
            @click="showPassword = !showPassword"
          >
            <i v-if="!showPassword" class="fa-solid fa-eye"></i>
            <i v-else class="fa-solid fa-eye-slash"></i>
          </button>
          <p
            class="text-danger mt-1 small"
            :style="{ display: passwordStatusDisplay }"
          >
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
          />
          <button
            type="button"
            class="position-absolute top-50 end-0 translate-middle-y border-0 bg-transparent p-0"
            @click="showConfirmPassword = !showConfirmPassword"
          >
            <i v-if="!showConfirmPassword" class="fa-solid fa-eye"></i>
            <i v-else class="fa-solid fa-eye-slash"></i>
          </button>
          <p
            class="text-danger mt-1 small"
            :style="{ display: confirmPasswordDoesNotMatch }"
          >
            The password confirmation does not match
          </p>
          <p
            class="text-success mt-1 small"
            :style="{ display: confirmPasswordDoesMatch }"
          >
            The password confirmation does match
          </p>
        </div>


        <!-- Terms & Conditions -->
        <div class="form-check mb-3">
          <input
            class="form-check-input"
            type="checkbox"
            id="terms"
            v-model="signupData.agreeTerms"
          />
          <label class="form-check-label" for="terms">
            By signing up, I agree to
            <a href="#" class="text-primary">Terms & Conditions</a> and
            <a href="#" class="text-primary">Privacy Policy</a>.
          </label>
        </div>

        <!-- Register Button -->
        <div class="mb-3">
          <base-button type="submit" class="w-100 btn-primary py-2">
            Sign up
          </base-button>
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
import { reactive, ref } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";

const store = useStore();
const router = useRouter();

const signupData = reactive({
  firstname: "",
  lastname: "",
  username: "",
  email: "",
  password: "",
  confirmationPassword: "",
  agreeTerms: false,
});

const showPassword = ref(false);
const showConfirmPassword = ref(false);

// Error / success display
const passwordStatusDisplay = ref("none");
const confirmPasswordDoesNotMatch = ref("none");
const confirmPasswordDoesMatch = ref("none");

const passwordCheck = () => {
  passwordStatusDisplay.value = signupData.password.length < 8 ? "block" : "none";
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
    return;
  }

  confirmPasswordDoesNotMatch.value = "none";
  confirmPasswordDoesMatch.value = "block";
};



const register = async () => {
  if (
    signupData.password.length < 8 ||
    signupData.password !== signupData.confirmationPassword
  ) {
    confirmPasswordDoesNotMatch.value = "block";
    confirmPasswordDoesMatch.value = "none";
    return;
  }

  try {
    await store.dispatch("auth/getRegisterData", signupData);
    if (store.state.auth.isLogin) router.push("/");
    else console.error("Register failed — user not logged in");
  } catch (err) {
    console.error("Register error:", err);
  }
};
</script>

<style scoped>
input::placeholder {
  color: #6c757d;
}
</style>
