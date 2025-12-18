import axios from "axios"
import Cookies from "js-cookie"

export default {
  namespaced: true,
  state() {
    return {
      token: null,
      tokenExpirationDate: null,
      userLogin: {},
      isLogin: false,
      userId: null,
    }
  },
  mutations: {
    setToken(state, { idToken, expiresIn }) {
      state.token = idToken
      state.tokenExpirationDate = expiresIn
      Cookies.set("tokenExpirationDate", expiresIn, { expires: 7 })
      Cookies.set("jwt", idToken, { expires: 7 })
    },

    setUserLogin(state, { userData, loginStatus }) {
      state.userLogin = userData
      state.isLogin = loginStatus
      state.userId = userData.userId
    },

    setUserLogout(state) {
      state.token = null
      state.userLogin = {}
      state.isLogin = false
      state.tokenExpirationDate = null
      state.userId = null

      Cookies.remove("jwt")
      Cookies.remove("tokenExpirationDate")
      Cookies.remove("UID")
    },
  },

  actions: {
    async getRegisterData({ dispatch }, payload) {
      const APIkey = "AIzaSyCCYosUYEc2j2oDpFv2arrkdshdqK7M0Yw"
      const authURL = "https://identitytoolkit.googleapis.com/v1/accounts:signUp?key="

      try {
        const { data } = await axios.post(authURL + APIkey, {
          email: payload.email,
          password: payload.password,
          returnSecureToken: true,
        })

        const newUserData = {
          userId: data.localId,
          firstname: payload.firstname,
          username: payload.username,
          email: payload.email,
          imageLink: payload.imageLink,
        }

        // Save user to DB
        await dispatch("addNewUser", newUserData)

        console.log("User registered (NOT logged in)")

      } catch (err) {
        alert("REGISTER ERROR:\n\n" + JSON.stringify(err.response?.data || err.message, null, 2))
      }
    },


    async addNewUser({ commit, state }, payload) {
      try {
        console.log("📝 Adding new user to database:", payload.userId);
        const response = await axios.post(
          `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/users/${payload.userId}.json?auth=${state.token}`,
          payload,
        )
        console.log("✅ User saved to database:", response.data);

        // commit("setUserLogin", { userData: payload, loginStatus: true })
        // console.log("✅ User login state committed");
      } catch (err) {
        console.error("❌ addNewUser failed:", err.response?.data || err.message);
      }
    },

    async getLoginData({ commit, dispatch, state }, payload) {
      const APIkey = "AIzaSyCCYosUYEc2j2oDpFv2arrkdshdqK7M0Yw"
      const authUrl = "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key="

      try {
        const { data } = await axios.post(authUrl + APIkey, {
          email: payload.email,
          password: payload.password,
          returnSecureToken: true,
        })

        const expiresIn = new Date().getTime() + 10 * 60 * 1000

        commit("setToken", {
          idToken: data.idToken,
          expiresIn: expiresIn,
        })

        Cookies.set("UID", data.localId, { expires: 7 })

        await dispatch("getUser", { userId: data.localId, token: data.idToken })

        await dispatch("cart/loadTransactions", null, { root: true })
        await dispatch("wishlist/loadWishlist", data.localId, { root: true })
      } catch (err) {
        console.error("Login failed:", err.response?.data || err.message)
      }
    },

    async getUser({ commit }, { userId, token }) {
      try {
        const { data } = await axios.get(
          `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/users/${userId}.json?auth=${token}`,
        )

        if (data) {
          commit("setUserLogin", { userData: data, loginStatus: true })
        } else {
          console.warn("User not found in database, but authentication succeeded")
          // Set login status to true since user authenticated successfully
          // even if profile data doesn't exist yet
          commit("setUserLogin", { userData: { userId }, loginStatus: true })
        }
      } catch (err) {
        console.error("Error fetching user:", err)
        // Still mark as logged in if we have a valid token
        commit("setUserLogin", { userData: { userId }, loginStatus: true })
      }
    },

    async updateUserProfile({ commit, state }, payload) {
      try {
        const token = state.token
        const userId = state.userLogin.userId

        // Validate payload: ensure we're sending a plain JSON object
        if (payload === null || typeof payload !== 'object' || Array.isArray(payload)) {
          throw new Error('Payload must be a JSON object')
        }

        const safePayload = {}
        for (const [key, value] of Object.entries(payload)) {
          // Reject File/Blob objects because Realtime DB expects JSON
          if (
            (typeof File !== 'undefined' && value instanceof File) ||
            (typeof Blob !== 'undefined' && value instanceof Blob)
          ) {
            throw new Error('Cannot upload File objects. Convert image to base64 string and pass as `imageLink`.')
          }
          safePayload[key] = value
        }

        // Debug log to help trace invalid payload issues (can remove later)
        try {
          console.debug('updateUserProfile payload', JSON.stringify(safePayload).slice(0, 200))
        } catch (e) {
          console.debug('updateUserProfile payload (could not stringify)')
        }

        // Use PATCH to merge data instead of POST which creates nested structure
        try {
          await axios.patch(
            `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/users/${userId}.json?auth=${token}`,
            safePayload,
            { headers: { 'Content-Type': 'application/json' } }
          )
        } catch (err) {
          // If Firebase rejects JSON (400) and we included a large data URL image, retry without imageLink
          const isBadRequest = err.response && err.response.status === 400
          const hasDataUrlImage = typeof safePayload.imageLink === 'string' && safePayload.imageLink.startsWith('data:')
          console.error('PATCH failed, status:', err.response?.status, 'message:', err.message)
          if (isBadRequest && hasDataUrlImage) {
            console.warn('Retrying PATCH without `imageLink` because Firebase rejected the payload')
            const payloadWithoutImage = { ...safePayload }
            delete payloadWithoutImage.imageLink
            await axios.patch(
              `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/users/${userId}.json?auth=${token}`,
              payloadWithoutImage,
              { headers: { 'Content-Type': 'application/json' } }
            )

            // Update local state merging everything except the imageLink change
            const updatedUserData = { ...state.userLogin, ...payloadWithoutImage }
            commit('setUserLogin', { userData: updatedUserData, loginStatus: true })

            // Inform caller that image wasn't updated
            return { success: true, message: 'Profile updated, but image was skipped due to size/format limitations.' }
          }

          // rethrow the original error if we can't recover
          throw err
        }

        // Update local state with merged data
        const updatedUserData = { ...state.userLogin, ...payload }
        commit("setUserLogin", { userData: updatedUserData, loginStatus: true })

        return { success: true, message: "Profile updated successfully!" }
      } catch (err) {
        console.error("Update failed:", err)
        throw new Error(err.response?.data?.error || err.message)
      }
    },

    async deleteAccount({ commit, state }) {
      const APIkey = "AIzaSyCCYosUYEc2j2oDpFv2arrkdshdqK7M0Yw"
      try {
        const token = state.token
        const userId = Cookies.get("UID") || state.userLogin.userId

        if (!userId || !token) {
          throw new Error("User not authenticated")
        }

        // Delete Firebase Authentication account
        try {
          await axios.post(
            `https://identitytoolkit.googleapis.com/v1/accounts:delete?key=${APIkey}`,
            { idToken: token }
          )
          console.log("✅ Firebase auth account deleted");
        } catch (authErr) {
          console.error("⚠️ Failed to delete Firebase auth account:", authErr.response?.data || authErr.message);
          // Continue with database cleanup even if auth deletion fails
        }

        // Delete user data
        await axios.delete(
          `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/users/${userId}.json?auth=${token}`,
        )

        // Delete user's cart
        await axios.delete(
          `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/cart/${userId}.json?auth=${token}`,
        ).catch(() => {
          // Cart may not exist, ignore error
        })

        // Delete user's wishlist
        await axios.delete(
          `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/wishlist/${userId}.json?auth=${token}`,
        ).catch(() => {
          // Wishlist may not exist, ignore error
        })

        // Delete user's transactions
        await axios.delete(
          `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/transactions/${userId}.json?auth=${token}`,
        ).catch(() => {
          // Transactions may not exist, ignore error
        })

        // Logout user
        commit("setUserLogout")

        return { success: true, message: "Account deleted successfully" }
      } catch (err) {
        console.error("Delete account failed:", err)
        throw new Error(err.response?.data?.error || err.message)
      }
    },
  },
}

