<script setup>
import { useRouter } from "vue-router";
import { useStore } from "vuex";
import { computed, ref } from "vue";
import ConfirmModal from "../ui/ConfirmModal.vue";

const store = useStore();
const router = useRouter();

// FIX — this is your real user data path
const userData = computed(() => store.state.auth.userLogin || {});

const profileImage = computed(() => {
  return userData.value?.imageLink || '/src/assets/default.png';
});

const wishlistCount = computed(() => store.getters['wishlist/wishlistCount'] || 0);
const cartCount = computed(() => store.state.cart.cartItems?.length || 0);

const showLogoutModal = ref(false);

const openLogoutModal = () => { showLogoutModal.value = true };

const confirmLogout = () => {
  store.commit("auth/setUserLogout");
  router.push("/");
  showLogoutModal.value = false;
};
</script>


<template>
  <div class="d-flex align-items-center gap-4">

    <router-link to="/cart" class="text-decoration-none text-dark">
      <div class="position-relative mt-2">
        <i class='bxr bx-cart fs-4'></i>
        <span v-if="cartCount > 0" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
          {{ cartCount }}
        </span>
      </div>
    </router-link>

    <router-link to="/wishlist" class="text-decoration-none text-dark">
      <div class="position-relative mt-2">
        <i class='bxr bx-heart fs-4'></i>
        <span v-if="wishlistCount > 0" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
          {{ wishlistCount }}
        </span>
      </div>
    </router-link>

    <div class="d-flex">
      <div class="dropdown d-flex align-items-center">
        <a 
          class="d-flex align-items-center text-decoration-none"
          href="#"
          data-bs-toggle="dropdown"
        >
          <img 
            :src="profileImage"
            :alt="userData?.firstname || 'Profile'"
            class="rounded-circle me-2"
            style="width: 40px; height: 40px; object-fit: cover; background-color: #f0f0f0;"
            @error="$event.target.src = '/default-avatar.png'"
          />

          <i class='bxr bx-caret-down fs-5' style='color:#000000'></i> 
        </a>
        <ul class="dropdown-menu dropdown-menu-end">
          <li class="py-1">
            <router-link to="/user/personal-info" class="dropdown-item d-flex align-items-center gap-2">
              <i class='bxr bx-user fs-5'></i> Profile
            </router-link>
          </li>

          <li class="py-1">
            <router-link to="/user/transaction-history" class="dropdown-item d-flex align-items-center gap-2">
              <i class='bxr bx-receipt fs-5'></i> Order
            </router-link>
          </li>

          <li class="py-1">
            <button class="dropdown-item text-danger d-flex align-items-center gap-2" @click="openLogoutModal">
              <i class='bxr bx-arrow-out-right-square-half fs-5'></i> Logout
            </button>
          </li>
        </ul>
      </div>

      <div class="dropdown ">
        <button 
          class="btn btn-sm dropdown-toggle p-3 py-2 fs-6" 
          data-bs-toggle="dropdown"
        >
          EN
        </button>

        <ul class="dropdown-menu dropdown-menu-end">
          <li><button class="dropdown-item py-1">🇺🇸 EN</button></li>
          <li><button class="dropdown-item py-1">🇮🇩 ID</button></li>
          <li><button class="dropdown-item py-1">🇯🇵 JP</button></li>
        </ul>
      </div>
    </div>
  </div>

  <ConfirmModal
    :isOpen="showLogoutModal"
    title="Logout"
    message="Are you sure you want to logout?"
    confirmText="Logout"
    cancelText="Cancel"
    @confirm="confirmLogout"
    @close="showLogoutModal = false"
  />
</template>
