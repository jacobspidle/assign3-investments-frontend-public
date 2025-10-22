/* eslint-disable vue/multi-word-component-names */
<template>
  <div class="container py-4" style="max-width:680px">
    <h3>Register</h3>
    <div v-if="err" class="alert alert-danger">User exists or invalid data.</div>
    <form @submit.prevent="register">
      <div class="row">
        <div class="col-md-6 mb-2"><input v-model="f.username" class="form-control" placeholder="Username" required /></div>
        <div class="col-md-6 mb-2"><input v-model="f.email" type="email" class="form-control" placeholder="Email" /></div>
        <div class="col-md-6 mb-2"><input v-model="f.first_name" class="form-control" placeholder="First name" /></div>
        <div class="col-md-6 mb-2"><input v-model="f.last_name" class="form-control" placeholder="Last name" /></div>
        <div class="col-md-6 mb-2"><input v-model="f.password" type="password" class="form-control" placeholder="Password" required /></div>
        <div class="col-md-6 mb-3"><input v-model="f.password2" type="password" class="form-control" placeholder="Re-enter password" required /></div>
      </div>
      <button class="btn btn-primary">Create account</button>
    </form>
  </div>
</template>

<script>
import { APIService } from "@/http/APIService";
const api = new APIService();

export default {
  name: 'Register',
  data: () => ({ f: { username:"", email:"", first_name:"", last_name:"", password:"", password2:"" }, err: false }),
  methods: {
    async register() {
      try {
        const r = await api.registerUser(this.f);
        if (r.status === 201) this.$router.push("/auth");
        else this.err = true;
      } catch { this.err = true; }
    },
  },
};
</script>
