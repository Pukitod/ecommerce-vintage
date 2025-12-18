import axios from "axios";

export default {
  namespaced: true,
  state() {
    return {
      token: null, // menyimpan token log in
      tokenExpirationDate: null, // menyimpan batas waktu masa berlaku token
      userLogin: {}, // userLogin data dari user yang login/register
      isLogin: false, // status login true/false
    };
  },
  mutations: {
    setToken(state, { idToken, expiresIn }) {
      state.token = idToken;
      state.tokenExpirationDate = expiresIn;
      Cookies.set("tokenExpirationDate", expiresIn, { expires: 7 });
      Cookies.set("jwt", idToken, { expires: 7 });
    },

    setUserLogin(state, { userData, loginStatus }) {
      state.userLogin = userData;
      state.isLogin = loginStatus;
    },

    setUserLogout(state) {
      state.token = null;
      state.userLogin = {};
      state.isLogin = false;
      state.tokenExpirationDate = null;

      Cookies.remove("jwt");
      Cookies.remove("tokenExpirationDate");
      Cookies.remove("UID");
    }
  },

  actions: {
    // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    async getRegisterData({ commit, dispatch }, payload) {
      const APIkey = "AIzaSyCCYosUYEc2j2oDpFv2arrkdshdqK7M0Yw";
      const authURL =
        "https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=";

      try {
        const { data } = await axios.post(authURL + APIkey, {
          email: payload.email,
          password: payload.password,
          returnSecureToken: true,
        });

        const expiresIn = new Date().getTime() + 10 * 60 * 1000;

        commit("setToken", {
          idToken: data.idToken,
          expiresIn: expiresIn,
        });

        const newUserData = {
          userId: data.localId,
          firstname: payload.firstname,
          lastname: payload.lastname,
          username: payload.username,
          email: payload.email,
          imageLink: payload.imageLink,
        };

        Cookies.set("UID", newUserData.userId, { expires: 7 });

        await dispatch("addNewUser", newUserData);
      } catch (err) {
        console.log("Register failed:", err.response?.data || err.message);
      }
    },

    async addNewUser({ commit, state }, payload) {
      try {
        await axios.post(
          `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/users/${payload.userId}.json?auth=${state.token}`,
          payload
        );

        commit("setUserLogin", { userData: payload, loginStatus: true });
      } catch (err) {
        console.log("addNewUser failed:", err.response?.data || err.message);
      }
    },

    // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    async getLoginData({ commit, dispatch, state }, payload) {
      const APIkey = "AIzaSyDdwjihO40mUcH3K1_BOl2Xx2JeSxBvQT0";
      const authUrl =
        "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=";

      try {
        // Sign in with Firebase Auth
        const { data } = await axios.post(authUrl + APIkey, {
          email: payload.email,
          password: payload.password,
          returnSecureToken: true,
        });

        const expiresIn = new Date().getTime() + 10 * 60 * 1000;

        // Save token in state and cookies
        commit("setToken", {
          idToken: data.idToken,
          expiresIn: expiresIn,
        });

        Cookies.set("UID", data.localId, { expires: 7 });

        // Fetch the user's data using the secure endpoint
        await dispatch("getUser", { userId: data.localId, token: data.idToken });
      } catch (err) {
        console.error("Login failed:", err.response?.data || err.message);
      }
    },

    async getUser({ commit }, { userId, token }) {
      try {
        const { data } = await axios.get(
          `https://final-test-3fa26-default-rtdb.asia-southeast1.firebasedatabase.app/users/${userId}.json?auth=${token}`
        );
        console.log("Fetched user:", data);

        if (data) {
          commit("setUserLogin", { userData: data, loginStatus: true });
        } else {
          console.warn("User not found in database");
        }
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    }
  }
};
