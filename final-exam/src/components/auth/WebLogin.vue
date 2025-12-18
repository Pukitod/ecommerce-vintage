<script setup>
import BaseInput from "../ui/BaseInput.vue"
import BaseButton from "../ui/BaseButton.vue";

import { useRouter } from "vue-router"; // ✅ correct
import { useStore } from "vuex";        // ✅ correct
import {reactive} from "vue";

const loginData = reactive({
  email:"",
  password:"",
  isLogin: true,
})

const store = useStore();
const router = useRouter();

const login = async () => {
  await store.dispatch("auth/getLoginData", loginData);
  router.push("/")
}



</script>
<template>
  <div class="container-fluid " >
    <div style="background-color: #ffffff; width: 400px;" class="p-5 m-auto my-5 login-form">
      <div class="text-start">
        <h5 class="mt-4">Log in to Vintage</h5>
        <p class="mt-3">Enter your details below</p>
      </div>
      <form @submit.prevent="login">
        <div class="my-4">
          <base-input 
            type="email"
            identity="email"
            placeholder="Your Username"
            label="Email"
            v-model="loginData.email">
          </base-input>
          <!-- Email -->
          </div>

        <div class="my-4">
          <base-input 
            type="password"
            identity="password"
            placeholder="Your password"
            label="Password"
            v-model="loginData.password">
          </base-input>
          <!-- Password -->
          </div>


        <div class="text-center mt-4">
          <BaseButton type="submit" label="Login" />
        </div>
      </form>
      <div class="text-center mt-4">
        <p class="fw-semibold">
          Don’t have an account?<span style="color: #4c4ddc">
            <router-link to="/signup" ><a class="text-decoration-none"> Signup</a></router-link></span>
        </p>
      </div>
    </div>
  </div>
</template>