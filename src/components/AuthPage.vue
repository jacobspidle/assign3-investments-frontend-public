/* eslint-disable vue/multi-word-component-names */
<template>
  <div class="container py-4" style="max-width:560px">
    <h3>Login</h3>

    <div v-if="err" class="alert alert-danger">
      {{ errMsg || 'Invalid username or password.' }}
    </div>

    <form @submit.prevent="login">
      <input
        v-model="credentials.username"
        class="form-control mb-2"
        placeholder="Username"
        required
      />
      <input
        v-model="credentials.password"
        class="form-control mb-3"
        placeholder="Password"
        type="password"
        required
      />
      <button class="btn btn-primary w-100">Login</button>
    </form>
  </div>
</template>

<script>
import { APIService } from "@/http/APIService";
const api = new APIService();

export default {
  name: "Auth",
  data: () => ({
    credentials: { username: "", password: "" },
    err: false,
    errMsg: "",
  }),
  methods: {
    async login() {
      this.err = false;
      this.errMsg = "";
      try {
        // Clear any old tokens first
        localStorage.clear();
        localStorage.setItem("isAuthenticated", false);

        // Tutorial backend: POST https://<site>/api/
        const res = await api.authenticateLogin(this.credentials);

        // Be robust to different token shapes
        const access = res?.data?.access || res?.data?.token;
        const refresh = res?.data?.refresh || null;
        if (!access) throw new Error("No access token returned from API.");

        localStorage.setItem("access", access);
        if (refresh) localStorage.setItem("refresh", refresh);
        localStorage.setItem("isAuthenticated", true);
        localStorage.setItem("username", this.credentials.username);

        // Optional: fetch user info; non-fatal if it fails
        try {
          const u = await api.getUser();
          if (u?.data) {
            localStorage.setItem("is_superuser", JSON.stringify(u.data.is_superuser));
            localStorage.setItem("userID", String(u.data.pk));
            localStorage.setItem("validUserName", u.data.username);
          }
        } catch (e) {
          console.debug("getUser optional fetch failed", e);
        }

        // Go home
        window.location = "/";
      } catch (e) {
        console.debug("Login failed:", e?.response?.data || e?.message || e);
        this.err = true;
        this.errMsg =
          (e?.response?.data && JSON.stringify(e.response.data)) ||
          "Invalid username or password.";
      }
    },
  },
};
</script>
