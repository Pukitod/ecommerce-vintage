<script setup>
import { computed, onMounted } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import EmptyState from '../ui/EmptyState.vue';

const store = useStore();
const router = useRouter();

const wishlistItems = computed(() => store.state.wishlist.wishlistItems);
const isLoading = computed(() => wishlistItems.value === null);

onMounted(async () => {
  const userId = store.state.auth.userLogin?.userId;
  if (userId) {
    await store.dispatch('wishlist/loadWishlist', userId);
  }
});

const removeFromWishlist = async (itemId) => {
  try {
    await store.dispatch('wishlist/removeFromWishlist', itemId);
  } catch (error) {
    alert('Failed to remove item from wishlist');
  }
};

const addToCart = (item) => {
  store.dispatch('cart/addToCart', {
    id: item.id,
    title: item.name,
    price: item.price,
    imageLink: item.image,
    quantity: 1
  });
  alert('Item added to cart!');
};

const viewItem = (itemId) => {
  router.push(`/item/${itemId}`);
};
</script>

<template>
  <div class="container-lg py-5 mt-5">
    <div class="row">
      <div class="col-12">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="fw-bold mb-0">Favorite Items</h2>
          <span class="text-muted">{{ wishlistItems.length }} Items</span>
        </div>

        <div v-if="isLoading" class="text-center py-5">
          <div class="spinner-border text-info" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>

        <EmptyState
          v-else-if="wishlistItems.length === 0"
          icon="bx bx-heart"
          iconSize="3rem"
          iconColor="#6c757d"
          title="Your wishlist is empty"
          description="Start adding items you love!"
          buttonText="Browse Products"
          buttonLink="/product"
        />

        <div v-else class="row g-4">
          <div v-for="item in wishlistItems" :key="item.id" class="col-12 col-md-6 col-lg-4">
            <div class="card h-100 border-0 shadow-sm wishlist-card">
              <div class="position-relative" @click="viewItem(item.id)" style="cursor: pointer;">
                <img 
                  :src="item.image" 
                  :alt="item.name"
                  class="card-img-top wishlist-image"
                />
                <button 
                  class="btn btn-light position-absolute top-0 end-0 m-3 rounded-circle heart-btn"
                  @click.stop="removeFromWishlist(item.id)"
                  aria-label="Remove from wishlist"
                >
                  <i class='bx bxs-heart text-danger'></i>
                </button>
              </div>
              
              <div class="card-body">
                <h6 class="card-title fw-semibold mb-2" @click="viewItem(item.id)" style="cursor: pointer;">
                  {{ item.name }}
                </h6>
                
                <p class=" fw-bold mb-2">
                  Rp{{ item.price?.toLocaleString('id-ID') }}
                </p>
                
                <div class="d-flex gap-2 mb-3 small text-muted">
                  <span v-if="item.size">{{ item.size }}</span>
                  <span v-if="item.condition">• {{ item.condition }}</span>
                  <span v-if="item.category">• {{ item.category }}</span>
                </div>

                <button 
                  class="btn teal w-100 fw-semibold"
                  @click="addToCart(item)"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wishlist-card {
  transition: transform 0.2s ease-in-out;
}

.wishlist-card:hover {
  transform: translateY(-4px);
}

.wishlist-image {
  height: 280px;
  object-fit: cover;
}

.heart-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.heart-btn:hover {
  transform: scale(1.1);
}

.teal{
  background-color: #066A70 !important;
  color: white !important;
}

</style>
