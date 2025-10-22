/* eslint-disable vue/multi-word-component-names */
<template>
  <div class="container py-3">
    <h3>Stocks</h3>

    <div v-if="!isAuthed" class="alert alert-info">
      Please log in to view stocks.
    </div>

    <div v-else>
      <div class="mb-3">
        <button class="btn btn-sm btn-primary" @click="add()">Add Stock</button>
      </div>

      <table class="table table-striped">
        <thead>
          <tr>
            <th>#</th><th>Symbol</th><th>Name</th><th>Shares</th><th style="width:160px;">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in stocks" :key="s.pk">
            <td>{{ s.pk }}</td>
            <td>{{ s.symbol }}</td>
            <td>{{ s.name }}</td>
            <td>{{ s.shares }}</td>
            <td>
              <button class="btn btn-sm btn-outline-secondary me-2" @click="edit(s)">Edit</button>
              <button class="btn btn-sm btn-outline-danger" @click="remove(s.pk)">Delete</button>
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
  name: "StockList",
  data: () => ({
    stocks: [],
    err: false,
    errMsg: "",
    isAuthed: JSON.parse(localStorage.getItem("isAuthenticated") || "false"),
  }),
  async mounted() {
    if (!this.isAuthed) return;
    await this.fetchStocks();
  },
  methods: {
    async fetchStocks() {
      this.err = false; this.errMsg = "";
      try {
        const r = await api.getStockList();
        this.stocks = r.data?.data || r.data;
      } catch (e) {
        if (e?.response?.status === 401) {
          localStorage.clear(); this.$router.push("/auth");
        } else {
          this.err = true;
          this.errMsg = "Failed to load stocks.";
          console.debug(e?.response?.data || e);
        }
      }
    },

    async add() {
      const symbol = prompt("Symbol (e.g., AAPL):");
      if (!symbol) return;
      const name = prompt("Name:");
      if (name == null) return;
      const shares = Number(prompt("Shares:") || 0);
      try {
        const r = await api.addStock({ symbol, name, shares });
        if (r?.data && (r.data.pk || r.data.symbol)) {
          this.stocks.push(r.data);
        } else {
          await this.fetchStocks();
        }
      } catch (e) {
        alert("Add failed.");
        console.debug(e?.response?.data || e);
      }
    },

    async edit(s) {
      const symbol = prompt("Symbol:", s.symbol);
      if (symbol == null) return;
      const name = prompt("Name:", s.name);
      if (name == null) return;
      const shares = Number(prompt("Shares:", s.shares) || 0);
      try {
        const r = await api.updateStock({ ...s, symbol, name, shares });
        Object.assign(s, r?.data || { ...s, symbol, name, shares });
      } catch (e) {
        alert("Update failed.");
        console.debug(e?.response?.data || e);
      }
    },

    async remove(pk) {
      if (!confirm("Delete this stock?")) return;
      try {
        await api.deleteStock(pk);
        this.stocks = this.stocks.filter(x => x.pk !== pk);
      } catch (e) {
        alert("Delete failed.");
        console.debug(e?.response?.data || e);
      }
    },
  },
};
</script>
