/* eslint-disable vue/multi-word-component-names */
<template>
  <div class="container py-3">
    <h3>Investments</h3>

    <div v-if="!isAuthed" class="alert alert-info">
      Please log in to view investments.
    </div>

    <div v-else>
      <div class="mb-3">
        <button class="btn btn-sm btn-primary" @click="add()">Add Investment</button>
      </div>

      <table class="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Category</th>
            <th>Description</th>
            <th>Acquired Value</th>
            <th>Recent Value</th>
            <th style="width:160px;">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="i in investments" :key="i.pk">
            <td>{{ i.pk }}</td>
            <td>{{ i.category }}</td>
            <td>{{ i.description }}</td>
            <td>{{ i.acquired_value }}</td>
            <td>{{ i.recent_value }}</td>
            <td>
              <button class="btn btn-sm btn-outline-secondary me-2" @click="edit(i)">Edit</button>
              <button class="btn btn-sm btn-outline-danger" @click="remove(i.pk)">Delete</button>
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
  name: "InvestmentList",
  data: () => ({
    investments: [],
    err: false,
    errMsg: "",
    isAuthed: JSON.parse(localStorage.getItem("isAuthenticated") || "false"),
  }),
  async mounted() {
    if (!this.isAuthed) return;
    await this.fetchInvestments();
  },
  methods: {
    async fetchInvestments() {
      this.err = false; this.errMsg = "";
      try {
        const r = await api.getInvestmentList();
        this.investments = r.data?.data || r.data;
      } catch (e) {
        if (e?.response?.status === 401) {
          localStorage.clear();
          this.$router.push("/auth");
        } else {
          this.err = true;
          this.errMsg = "Failed to load investments.";
          console.debug(e?.response?.data || e);
        }
      }
    },

    async add() {
      const category = prompt("Category (e.g., Bond, Stock, RealEstate):");
      if (!category) return;
      const description = prompt("Description:") || "";
      const acquired_value = Number(prompt("Acquired Value:") || 0);
      const recent_value = Number(prompt("Recent Value:") || 0);
      try {
        const r = await api.addInvestment({ category, description, acquired_value, recent_value });
        if (r?.data && (r.data.pk || r.data.category)) {
          this.investments.push(r.data);
        } else {
          await this.fetchInvestments();
        }
      } catch (e) {
        alert("Add failed.");
        console.debug(e?.response?.data || e);
      }
    },

    async edit(i) {
      const category = prompt("Category:", i.category);
      if (category == null) return;
      const description = prompt("Description:", i.description);
      if (description == null) return;
      const acquired_value = Number(prompt("Acquired Value:", i.acquired_value) || 0);
      const recent_value = Number(prompt("Recent Value:", i.recent_value) || 0);
      try {
        const r = await api.updateInvestment({ ...i, category, description, acquired_value, recent_value });
        Object.assign(i, r?.data || { ...i, category, description, acquired_value, recent_value });
      } catch (e) {
        alert("Update failed.");
        console.debug(e?.response?.data || e);
      }
    },

    async remove(pk) {
      if (!confirm("Delete this investment?")) return;
      try {
        await api.deleteInvestment(pk);
        this.investments = this.investments.filter(x => x.pk !== pk);
      } catch (e) {
        alert("Delete failed.");
        console.debug(e?.response?.data || e);
      }
    },
  },
};
</script>
