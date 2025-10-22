// src/store/index.js
import { createStore } from "vuex";

export default createStore({
  state: () => ({
    isAuthenticated: JSON.parse(localStorage.getItem("isAuthenticated") || "false"),
    username: localStorage.getItem("username") || "Guest",
  }),
  mutations: {
    setAuth(state, val) {
      state.isAuthenticated = val;
      localStorage.setItem("isAuthenticated", JSON.stringify(val));
    },
    setUsername(state, name) {
      state.username = name;
      localStorage.setItem("username", name);
    },
  },
});
