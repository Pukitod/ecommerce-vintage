import axios from "axios"

export default {
  namespaced: true,

  state() {
    return {
      items: [],
      popularItems: [],
      newItems: [],
      itemDetail: {},
      searchQuery: "",
      selectedCategory: "",
      userLikedItems: [],
    }
  },

  getters: {
    filteredItems(state) {
      let filtered = [...state.items]

      // Filter by search query
      if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase()
        filtered = filtered.filter(
          (item) =>
            item.name?.toLowerCase().includes(query) ||
            item.description?.toLowerCase().includes(query) ||
            item.category?.toLowerCase().includes(query),
        )
      }

      // Filter by category
      if (state.selectedCategory) {
        filtered = filtered.filter((item) => item.category?.toLowerCase() === state.selectedCategory.toLowerCase())
      }

      return filtered
    },
  },

  mutations: {
    setItemData(state, payload) {
      state.items = payload
    },

    setItemDetail(state, payload) {
      state.itemDetail = payload
    },

    setPopularItems(state, payload) {
      state.popularItems = payload
    },

    setNewItems(state, payload) {
      state.newItems = payload
    },

    setSearchQuery(state, payload) {
      state.searchQuery = payload
    },

    setSelectedCategory(state, payload) {
      state.selectedCategory = payload
    },

    clearFilters(state) {
      state.searchQuery = ""
      state.selectedCategory = ""
    },

    addToUserLikedItems(state, itemId) {
      if (!state.userLikedItems.includes(itemId)) {
        state.userLikedItems.push(itemId)
      }
    },

    removeFromUserLikedItems(state, itemId) {
      state.userLikedItems = state.userLikedItems.filter(id => id !== itemId)
    },
  },

  actions: {
    // GET ALL ITEMS
    async getItemData({ commit }) {
      try {
        const { data } = await axios.get(
          "https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/products.json",
        )

        const arr = []
        for (const key in data) {
          arr.push({ id: key, ...data[key] })
        }

        // set full items
        commit("setItemData", arr)

        // create 5 random popular items
        const shuffled = [...arr].sort(() => 0.5 - Math.random())
        commit("setPopularItems", shuffled.slice(0, 5))

        // newest items = last 5 from Firebase order
        const newest = [...arr].slice(-5).reverse()
        commit("setNewItems", newest)
      } catch (err) {
        console.log(err)
      }
    },

    // GET SINGLE ITEM
    async getItemDetail({ commit }, payload) {
      try {
        const { data } = await axios.get(
          `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/products/${payload}.json`,
        )

        if (data) {
          // Include the ID in the item detail
          commit("setItemDetail", { id: payload, ...data })
        } else {
          commit("setItemDetail", {
            title: "Item Not Found",
            description: "The requested item could not be found.",
            imageLink: "/src/assets/default.png",
          })
        }
      } catch (err) {
        console.error("Error fetching item:", err)
        commit("setItemDetail", {
          title: "Error Loading Item",
          description: "There was an error loading this item.",
          imageLink: "/src/assets/default.png",
        })
      }
    },

    async toggleLike({ commit, state }, { itemId }) {
      try {
        const item = state.items.find(i => i.id === itemId)
        if (!item) throw new Error("Item not found")

        const currentLikes = item.likes || 0
        const isCurrentlyLiked = state.userLikedItems.includes(itemId)
        const newLikeCount = isCurrentlyLiked ? currentLikes - 1 : currentLikes + 1

        await axios.patch(
          `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/products/${itemId}.json`,
          { likes: newLikeCount }
        )

        item.likes = newLikeCount
        if (isCurrentlyLiked) {
          commit("removeFromUserLikedItems", itemId)
        } else {
          commit("addToUserLikedItems", itemId)
        }

        return { success: true, likes: newLikeCount }
      } catch (err) {
        console.error("toggleLike failed:", err)
        throw err
      }
    },
  },
}
