/* eslint-disable vue/multi-word-component-names */
<template>
  <div class="container py-3">
    <h3>Customers</h3>

    <div v-if="!isAuthed" class="alert alert-info">
      Please log in to view customers.
    </div>

    <div v-else>
      <div class="mb-3">
        <button class="btn btn-sm btn-primary" @click="add()">Add Customer</button>
      </div>

      <table class="table table-striped">
        <thead>
          <tr>
            <th>#</th><th>Name</th><th>City</th><th>State</th><th>Agent</th><th style="width:160px;">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in customers" :key="c.pk">
            <td>{{ c.cust_number }}</td>
            <td>{{ c.name }}</td>
            <td>{{ c.city }}</td>
            <td>{{ c.state }}</td>
            <td>{{ c.agent }}</td>
            <td>
              <button class="btn btn-sm btn-outline-secondary me-2" @click="edit(c)">Edit</button>
              <button class="btn btn-sm btn-outline-danger" @click="remove(c.pk)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>

      <div v-if="err" class="alert alert-danger mt-2">{{ errMsg }}</div>
    </div>
  </div>
</template>

<script>
import { APIService } from "@/http/APIService";
const api = new APIService();

export default {
  name: "CustomerList",
  data: () => ({
    customers: [],
    err: false,
    errMsg: "",
    isAuthed: JSON.parse(localStorage.getItem("isAuthenticated") || "false"),
  }),
  async mounted() {
    if (!this.isAuthed) return;
    await this.fetchCustomers();
  },
  methods: {
    async fetchCustomers() {
      this.err = false; this.errMsg = "";
      try {
        const res = await api.getCustomerList();
        this.customers = res.data?.data || res.data;
      } catch (e) {
        if (e?.response?.status === 401) {
          localStorage.clear();
          this.$router.push("/auth");
        } else {
          this.err = true;
          this.errMsg = "Failed to load customers.";
          console.debug(e?.response?.data || e);
        }
      }
    },

    async add() {
      const cust_number = prompt("Customer # (e.g., 1001):");
      if (!cust_number) return;
      const name = prompt("Name:");
      if (!name) return;
      const city = prompt("City:") || "";
      const state = prompt("State (e.g., NE):") || "";
      const agent = prompt("Agent:") || "";

      try {
        const r = await api.addNewCustomer({ cust_number, name, city, state, agent });
        if (r?.data && (r.data.pk || r.data.cust_number)) {
          this.customers.push(r.data);
        } else {
          await this.fetchCustomers();
        }
      } catch (e) {
        alert("Add failed.");
        console.debug(e?.response?.data || e);
      }
    },

    async edit(c) {
      const name  = prompt("Name:",  c.name);  if (name  == null) return;
      const city  = prompt("City:",  c.city);  if (city  == null) return;
      const state = prompt("State:", c.state); if (state == null) return;
      const agent = prompt("Agent:", c.agent); if (agent == null) return;

      try {
        const payload = { ...c, name, city, state, agent };
        const r = await api.updateCustomer(payload);
        Object.assign(c, r?.data || payload);
      } catch (e) {
        alert("Update failed.");
        console.debug(e?.response?.data || e);
      }
    },

    async remove(pk) {
      if (!confirm("Delete this customer?")) return;
      try {
        await api.deleteCustomer(pk);
        this.customers = this.customers.filter(x => x.pk !== pk);
      } catch (e) {
        alert("Delete failed.");
        console.debug(e?.response?.data || e);
      }
    },
  },
};
</script>
