<script setup>
import { computed } from "vue";
import { useStore } from "vuex";
const store = useStore();
    const emit = defineEmits(['changeComponent']);
    const menuClicked = option => {
        emit("changeComponent", option)
    }

// ✅ Extract the first user object if nested
const userData = computed(() => {
  const users = store.state.auth.userLogin;
  if (users && typeof users === "object" && !users.firstname) {
    const firstKey = Object.keys(users)[0];
    return users[firstKey] || {};
  }
  return users || {};
});

</script>
<template>

  <div class="col-lg-3 mb-4 mt-3 pt-5">
    <h3 class="mb-4">Settings</h3>
    <ul class="list-group">
      <li class="list-group-item user-menu"
        @click="menuClicked('personal-info')">
        <i class="fa-solid fa-user pe-2"></i>Profile Details
      </li>
      <li class="list-group-item user-menu" 
        @click="menuClicked('change-password')">
        <i class="fas fa-heart pe-2"></i>Change Password
      </li>
      <li class="list-group-item user-menu"
        @click="menuClicked('transaction-history')">
        <i class="fa-solid fa-burger pe-2"></i>Transaction History
      </li>
    </ul>
  </div>
</template>

<style scoped>
.user-menu:hover {
  cursor: pointer;
}
.list-group-item {
  background-color: #F5F5F5;
  border: none;

}

.inactive-color {
  color: #404040;
}
  *{
    background-color: #F5F5F5;
  }
</style>