<template>
  <ul class="nav justify-content-end">
    <div class="FS">Financial Services</div>
    <li class="nav-item"><router-link to="/">Home</router-link> |</li>
    <li class="nav-item"><router-link :to="{name:'CustomerList'}">Customers</router-link> |</li>

    <li class="nav-item" v-if="!authenticated"><router-link :to="{name:'Register'}">Register</router-link> |</li>
    <li class="nav-item" v-if="!authenticated"><router-link :to="{name:'Auth'}">Log in</router-link></li>

    <li class="nav-item" v-if="authenticated" @click="logout">
      <router-link :to="{name:'Auth'}">Logout</router-link>
    </li>
  </ul>

  <router-view/>
</template>

<script>
export default {
  name: 'App',
  data: () => ({ authenticated: false }),
  mounted() {
    this.authenticated = JSON.parse(localStorage.getItem("isAuthenticated") || "false");
  },
  methods: {
    logout() {
      localStorage.clear();
      localStorage.setItem("isAuthenticated", false);
      localStorage.setItem("username", "Guest");
      this.authenticated = false;
      window.location = "/";
    },
  },
}
</script>

<style>
.nav { padding: 1em; background-color: cadetblue; }
.nav a { color: black; padding: .5em; }
.FS { margin-right: 33em; font-weight: 600; }
</style>
