<script setup>
import { ref, computed } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import SuccessModal from '../modals/SuccessModal.vue'

const store = useStore()
const router = useRouter()

const props = defineProps({
  items: Array
})

const wishlistLoading = ref(null)
const showAddedToCart = ref(false)
const lastAddedItem = ref(null)

const isLoggedIn = computed(() => store.state.auth.isLogin)

const isInWishlist = (itemId) => {
  return store.getters['wishlist/isInWishlist'](itemId)
}

const toggleWishlist = async (item) => {
  if (!isLoggedIn.value) {
    alert('Please log in to add items to wishlist')
    return
  }

  wishlistLoading.value = item.id
  try {
    await store.dispatch('wishlist/toggleWishlist', item)
  } catch (err) {
    console.error('Failed to toggle wishlist:', err)
    alert('Failed to update wishlist')
  } finally {
    wishlistLoading.value = null
  }
}

const addToCart = async (item, event) => {
  event.preventDefault()
  event.stopPropagation()

  if (!isLoggedIn.value) {
    alert('Please log in to add items to cart')
    return
  }

  try {
    await store.dispatch('cart/addToCart', item)
    lastAddedItem.value = item
    showAddedToCart.value = true
  } catch (err) {
    console.error('Failed to add to cart:', err)
    alert('Failed to add item to cart')
  }
}

const goToCart = () => {
  showAddedToCart.value = false
  router.push('/cart')
}
</script>

<template>
  <div class="item-grid">
    <div 
      v-for="item in items" 
      :key="item.id"
      class="item-card-wrapper position-relative"
    >
      <router-link :to="`/item/${item.id}`" class="text-decoration-none">

        <div class="card h-100 border-0 shadow-sm product-card">

          <img
            :src="item.image"
            :alt="item.name"
            class="card-img-top"
            style="height: 160px; width: 100%; object-fit: cover;"
          />

          <div class="card-body p-3">
            <p class="mb-1 fw-semibold text-dark">Rp{{ item.price }}</p>
            <p class="mb-1 small text-secondary text-truncate">{{ item.name }}</p>
            <p class="mb-2 small text-secondary-emphasis">{{ item.category }}</p>

            <div class="d-flex gap-3 small text-secondary">
              <span>❤️ {{ item.likes }}</span>
              <span>💬 {{ item.comments }}</span>
            </div>
          </div>

        </div>

        <!-- Add to cart -->
        <button
          @click.prevent="addToCart(item, $event)"
          class="btn btn-light position-absolute top-0 start-0 m-2 rounded-circle action-btn"
        >
          <i class='bx bx-shopping-bag text-teal'></i>
        </button>

        <!-- Wishlist -->
        <button
          @click.prevent="toggleWishlist(item)"
          :disabled="wishlistLoading === item.id"
          class="btn btn-light position-absolute top-0 end-0 m-2 rounded-circle action-btn"
        >
          <i :class="isInWishlist(item.id) ? 'bx bxs-heart text-danger' : 'bx bx-heart'"></i>
        </button>

      </router-link>
    </div>
  </div>

  <SuccessModal
    :isOpen="showAddedToCart"
    icon="shopping-cart"
    :title="`'${lastAddedItem?.name}' successfully added to cart`"
    description="Successfully added to cart. Check your cart or continue shopping."
    secondaryButtonText="Continue shopping"
    primaryButtonText="Go to cart"
    @primary="goToCart"
    @secondary="showAddedToCart = false"
    @close="showAddedToCart = false"
  />
</template>

<style scoped>
/* Horizontal item scrolling */
.item-grid {
  display: flex;
  flex-wrap: nowrap;
  overflow-x: auto;
  gap: 12px;
  padding-bottom: 6px;
  scrollbar-width: none;
}
.item-grid::-webkit-scrollbar {
  display: none;
}

/* Small card width */
.item-card-wrapper {
  flex: 0 0 250px; 
}

/* Card styling */
.product-card {
  width: 100%;
  border-radius: 12px;
  transition: 0.2s ease;
  background: white;
}
.product-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0,0,0,0.12);
}

/* Action buttons */
.action-btn {
  width: 36px;
  height: 36px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: none;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  transition: 0.15s ease;
}
.action-btn:hover {
  transform: scale(1.12);
}
.text-teal {
  color: #066A70 !important;
}
</style>
