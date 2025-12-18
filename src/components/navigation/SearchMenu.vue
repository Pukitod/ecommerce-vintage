<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';

const store = useStore();
const router = useRouter();
const searchQuery = ref('');

const handleSearch = () => {
    if (searchQuery.value.trim()) {
    store.commit('item/setSearchQuery', searchQuery.value);
    router.push({ name: 'productPage' });
  }
};

const handleKeyPress = (event) => {
  if (event.key === 'Enter') {
    handleSearch();
  }
};

// Added click handler on search button to trigger search
const performSearch = () => {
  handleSearch();
};
</script>

<template>
  <div class="col-sm-8 col-4 py-0 justify-content-center">
    <div class="d-none d-sm-block">
      <div class="header__searchbar input-group align-items-center border w-100">
        <span class="px-2"><i class="fa-solid fa-magnifying-glass"></i></span>
        <input
          v-model="searchQuery"
          @keypress="handleKeyPress"
          type="text"
          class="form-control form-control-sm border-0 w-100"
          placeholder="Search for items"
        />
        <!-- Added search button for better UX -->
        <button
          @click="performSearch"
          type="button"
          class="btn btn-sm btn-link p-0 pe-2"
          aria-label="Search"
        >
          <i class="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
    <div class="d-block d-sm-none border-end text-end px-3">
      <i class="fa-solid fa-magnifying-glass"></i>
    </div>
  </div>
</template>
