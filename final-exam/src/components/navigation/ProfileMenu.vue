<script setup>
import { useRouter } from "vue-router";
import { useStore } from "vuex";

const store = useStore();
const router = useRouter();

const logout = () => {
  store.commit("auth/setUserLogout");
  router.push("/");
};
</script>

<template>
  <div
    class="header__signup col-8 col-sm-4 d-flex justify-content-evenly align-items-center text-decoration-none"
    style="text-align: right"
  >
    <ul class="navbar-nav">
      <li class="nav-item dropdown">
        <a
          class="nav-link dropdown-toggle"
          href="#"
          role="button"
          data-bs-toggle="dropdown">
            <i class="fa-solid fa-user" style="color: #4c4ddc"></i> <span class="mx-1 text-primary ">My Profile</span>
        </a>
        <ul class="dropdown-menu">
          <router-link to="/user/personal-info" class="dropdown-item">My Profile</router-link>
          <router-link to="/user/favourite-recipes" class="dropdown-item">Favorited Recipes</router-link>
          <router-link to="/user/user-recipe" class="dropdown-item">My Recipes</router-link>
          <router-link><hr class="dropdown-divider" /></router-link>
          <li class="dropdown-item" @click="logout">Logout</li>
        </ul>
      </li>
    </ul>
  </div>
</template>