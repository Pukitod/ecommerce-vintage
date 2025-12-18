import axios from "axios"
import Cookies from "js-cookie"

const state = {
  wishlistItems: [],
}

const mutations = {
  setWishlist(state, items) {
    state.wishlistItems = items
  },
  addToWishlist(state, item) {
    const exists = state.wishlistItems.find((i) => i.id === item.id)
    if (!exists) {
      state.wishlistItems.push(item)
    }
  },
  removeFromWishlist(state, itemId) {
    state.wishlistItems = state.wishlistItems.filter((i) => i.id !== itemId)
  },
  clearWishlist(state) {
    state.wishlistItems = []
  },
}

const actions = {
  async loadWishlist({ commit, rootState }, userId) {
    try {
      const token = rootState.auth.token
      const { data } = await axios.get(
        `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/wishlist/${userId}.json?auth=${token}`,
      )

      if (data) {
        const items = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }))
        commit("setWishlist", items)
      } else {
        commit("setWishlist", [])
      }
    } catch (error) {
      console.error("Error loading wishlist:", error)
      commit("setWishlist", [])
    }
  },

  async toggleWishlist({ state, commit, rootState }, product) {
    const userId = Cookies.get("UID")
    const token = rootState.auth.token

    if (!userId || !token) {
      throw new Error("User not authenticated")
    }

    const exists = state.wishlistItems.find((i) => i.id === product.id)

    try {
      if (exists) {
        await axios.delete(
          `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/wishlist/${userId}/${product.id}.json?auth=${token}`,
        )
        commit("removeFromWishlist", product.id)
        return false
      } else {
        const wishlistItem = {
          name: product.name,
          price: product.price,
          image: product.image,
          size: product.size,
          condition: product.condition,
          category: product.category,
          addedAt: Date.now(),
        }
        await axios.put(
          `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/wishlist/${userId}/${product.id}.json?auth=${token}`,
          wishlistItem,
        )
        commit("addToWishlist", { id: product.id, ...wishlistItem })
        return true
      }
    } catch (error) {
      console.error("Error toggling wishlist:", error)
      throw error
    }
  },

  async removeFromWishlist({ commit, rootState }, itemId) {
    const userId = Cookies.get("UID")
    const token = rootState.auth.token

    if (!userId || !token) return

    try {
      await axios.delete(
        `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/wishlist/${userId}/${itemId}.json?auth=${token}`,
      )
      commit("removeFromWishlist", itemId)
    } catch (error) {
      console.error("Error removing from wishlist:", error)
    }
  },
}

const getters = {
  wishlistCount: (state) => state.wishlistItems.length,
  isInWishlist: (state) => (itemId) => {
    return state.wishlistItems.some((item) => item.id === itemId)
  },
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters,
}
