<template>
    <header class="main-header shadow-sm bg-white border-bottom fixed-top py-2">
    <div class="container-md d-flex align-items-center justify-content-between">
      
      <!-- 🔹 Logo on the left -->
      <router-link to="/" class="logo d-flex align-items-center text-decoration-none">
        <img src="../../assets/logo-exam.png" style="width: auto; height: 40px;" alt="Logo" class="logo-img me-2" />
      </router-link>

      <!-- 🔹 Middle spacer (optional, keeps layout neat on wide screens) -->
      <div class="flex-grow-1">

      <!-- 🔹 Search bar aligned close to the right -->
      <search-menu></search-menu>
      </div>

      <!-- 🔹 Profile or Signup Menu -->
      <div class="menu-wrapper d-flex align-items-center">
        <!-- <sign-up-menu></sign-up-menu> -->
        <component :is="store.state.auth.token ? ProfileMenu : SignUpMenu" /> 
      </div>
      
    </div>
  </header>
</template>
<script setup>
import ProfileMenu from './ProfileMenu.vue';
import SearchMenu from './SearchMenu.vue';
import SignUpMenu from './SignUpMenu.vue';
import { useStore } from "vuex";
const store = useStore();
</script>

<style scoped>
.main-header {
  z-index: 1030;
}

/* ✅ Search bar style */
.header__searchbar {
  height: 38px;
  background-color: #f8f9fa;
  transition: box-shadow 0.2s ease-in-out;
}
.header__searchbar:focus-within {
  box-shadow: 0 0 0 2px rgba(76, 77, 220, 0.3);
}
.header__searchbar input::placeholder {
  font-size: 0.9rem;
  color: #888;
}

/* ✅ Right alignment adjustments */
.search-wrapper {
  width: 230px;
  flex-shrink: 0;
}

/* ✅ Dropdown-friendly */
.menu-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  z-index: 2000;
}

/* ✅ Mobile: hide search bar */
@media (max-width: 767px) {
  .search-wrapper {
    display: none;
  }
}
</style>