import axios from "axios"

export default {
  namespaced: true,

  state() {
    return {
      items: [],
      popularItems: [],
      newItems: [],
      itemDetail: {},
    }
  },

  getters: {},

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
  },

  actions: {
    // GET ALL ITEMS
    async getItemData({ commit }) {
      try {
        const { data } = await axios.get(
          "https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/products.json"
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
          `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/products/${payload}.json`
        )

        if (data) {
          commit("setItemDetail", data)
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
  },
}
