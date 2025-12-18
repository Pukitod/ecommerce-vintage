<script setup>
import { ref, onMounted, watch, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useStore } from "vuex";

const route = useRoute();
const router = useRouter();
const store = useStore();

const selectedProduct = ref({});
const isLoading = ref(true);
const relatedProducts = ref([]);

const isLoggedIn = computed(() => store.state.auth.isLogin);
const isInWishlist = computed(() => {
  if (!selectedProduct.value.id) return false;
  return store.getters['wishlist/isInWishlist'](selectedProduct.value.id);
});

onMounted(() => {
  if (route.params.id) loadProduct(route.params.id);
});

async function loadProduct(id) {
  isLoading.value = true;
  try {
    await store.dispatch("item/getItemData");
    await store.dispatch("item/getItemDetail", id);
    selectedProduct.value = store.state.item.itemDetail || {};
    
    // Load all items to show as related products
    const allItems = store.state.item.items || [];
    relatedProducts.value = allItems.filter(item => item.id !== id).slice(0, 8);
  } catch (error) {
    console.error(error);
  } finally {
    isLoading.value = false;
  }
}

watch(
  () => route.params.id,
  (newId) => {
    if (newId) loadProduct(newId);
  }
);

const addToCart = () => {
  if (!isLoggedIn.value) {
    alert('Please login to add items to cart');
    router.push('/login');
    return;
  }

  if (!selectedProduct.value.id || isLoading.value) {
    return;
  }

  store.dispatch('cart/addToCart', {
    id: selectedProduct.value.id,
    title: selectedProduct.value.name,
    price: selectedProduct.value.price,
    imageLink: selectedProduct.value.image,
    quantity: 1
  });

  alert('Item added to cart!');
};

const buyNow = () => {
  if (!isLoggedIn.value) {
    alert('Please login to purchase items');
    router.push('/login');
    return;
  }

  if (!selectedProduct.value.id || isLoading.value) {
    return;
  }

  store.commit('cart/clearCart');
  store.dispatch('cart/addToCart', {
    id: selectedProduct.value.id,
    title: selectedProduct.value.name,
    price: selectedProduct.value.price,
    imageLink: selectedProduct.value.image,
    quantity: 1
  });

  router.push('/checkout');
};

const toggleWishlist = async () => {
  if (!isLoggedIn.value) {
    alert('Please login to add items to wishlist');
    router.push('/login');
    return;
  }

  if (!selectedProduct.value.id || isLoading.value) {
    return;
  }

  try {
    const added = await store.dispatch('wishlist/toggleWishlist', selectedProduct.value);
    if (added) {
      alert('Item added to wishlist!');
    } else {
      alert('Item removed from wishlist');
    }
  } catch (error) {
    console.error('Error toggling wishlist:', error);
    alert('Failed to update wishlist');
  }
};
</script>

<template>
  <div class="container-lg pt-4">
    <button class="btn btn-link btn-sm text-secondary ps-0" @click="router.back()">
      ← Back
    </button>
  </div>

  <div v-if="isLoading" class="container-lg py-5 text-center">
    <div class="spinner-border text-info" role="status">
      <span class="visually-hidden">Loading...</span>
    </div>
  </div>

  <div v-else class="container-lg py-4">
    <div class="row g-5 mb-5">
      <div class="col-lg-6 d-flex justify-content-center" v-if="selectedProduct.image">
        <img
          :src="selectedProduct.image"
          :alt="selectedProduct.name"
          class="img-fluid rounded"
          style="height: 650px;width: auto; object-fit: cover;"
        />
      </div>

      <div class="col-lg-6">
        <div class="d-flex justify-content-between align-items-start mb-3">
          <div>
            <p class="fs-4 fw-bold mb-1">Rp{{ selectedProduct.price?.toLocaleString('id-ID') || 0 }}</p>
            <p class="text-secondary mb-0">{{ selectedProduct.name || "-" }}</p>
          </div>
          <button 
            class="btn btn-light border rounded-circle p-2" 
            @click="toggleWishlist"
            aria-label="Wishlist"
            style="width: 44px; height: 44px;"
          >
            <i v-if="isInWishlist" class='bx bxs-heart text-danger fs-5'></i>
            <i v-else class='bx bx-heart fs-5'></i>
          </button>
        </div>

        <div class="d-flex gap-3 mb-4 small text-secondary">
          <span>{{ selectedProduct.size || "-" }} / M</span>
          <span>{{ selectedProduct.condition || "-" }}</span>
          <span>{{ selectedProduct.location || "-" }}</span>
        </div>

        <div class="mb-4">
          <h6 class="fw-bold mb-2">Item Description</h6>
          <p class="small text-secondary" v-if="selectedProduct.description">
            {{ selectedProduct.description }}
          </p>
          <p class="small text-secondary" v-else>
            No description available for this item.
          </p>
        </div>

        <div class="mb-4">
          <div class="row g-3 small">
            <div class="col-6">
              <p class="text-secondary mb-2">Category</p>
              <p class="fw-semibold">{{ selectedProduct.categoryType || "-" }}</p>
            </div>
            <div class="col-6">
              <p class="text-secondary mb-2">Size</p>
              <p class="fw-semibold">{{ selectedProduct.size || "-" }}/M</p>
            </div>
            <div class="col-6">
              <p class="text-secondary mb-2">Condition</p>
              <p class="fw-semibold">{{ selectedProduct.condition || "-" }}</p>
            </div>
            <div class="col-6">
              <p class="text-secondary mb-2">Color</p>
              <p class="fw-semibold">{{ selectedProduct.color || "-" }}</p>
            </div>
            <div class="col-6">
              <p class="text-secondary mb-2">Uploaded</p>
              <p class="fw-semibold">{{ selectedProduct.uploaded || "-" }}</p>
            </div>
            <div class="col-6">
              <p class="text-secondary mb-2">Shipping</p>
              <p class="fw-semibold">Rp{{ selectedProduct.shipping?.toLocaleString('id-ID') || 0 }}</p>
            </div>
          </div>
        </div>

        <div class="d-grid gap-2 mb-4">
          <button class="btn teal fw-semibold py-3" @click="buyNow">Buy Now</button>
          <button class="btn outline-teal fw-semibold py-3" @click="addToCart">
            Add to Cart
          </button>
        </div>

        <div class="border-top pt-3 d-flex align-items-center gap-3">
          <img
            src="../../assets/8ff47eb53e06c197d165ac2490578d2691bbaf2a.jpg"
            alt="Seller"
            class="rounded-circle"
            style="width: 50px; height: 50px; object-fit: cover;"
          />
          <div>
            <p class="mb-0 fw-semibold text-dark">{{ selectedProduct.seller || "-" }}</p>
            <p class="mb-0 small text-warning">
              ★★★★★ ({{ selectedProduct.reviews || 0 }})
            </p>
          </div>
        </div>
      </div>
    </div>

        </div>

</template>

<style scoped>
.card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1) !important;
}

.text-secondary {
  font-size: 0.85rem !important;
  color: #6c757d !important;
}

.text-dark {
  color: #212529 !important;
}
.teal{
  background-color: #066A70 !important;
  color: white !important;
}
.outline-teal{
  border-color: #066A70 !important;
  color: #066A70 !important;
}
</style>
