<template>
  <div class="data">
    <h1>Data from API</h1>

    <table class="data-table" border="1" cellspacing="0" cellpadding="10">
      <thead>
        <tr>
          <th colspan="4" @click="sortData">Title</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in tableGrid" :key="i">
          <td v-for="item in row" :key="item.id">{{ item.title }}</td>
        </tr>
      </tbody>
    </table>

    <div class="pagination">
      <button @click="currentPage = 1" :disabled="currentPage === 1">⏮</button>
      <button @click="currentPage--" :disabled="currentPage === 1">‹</button>

      <button
        v-for="p in visiblePages"
        :key="p"
        @click="currentPage = p"
        :class="{ active: p === currentPage }"
      >
        {{ p }}
      </button>

      <button @click="currentPage++" :disabled="currentPage === totalPages">
        ›
      </button>
      <button
        @click="currentPage = totalPages"
        :disabled="currentPage === totalPages"
      >
        ⏭
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import axios from "axios";

const data = ref([]);
const currentPage = ref(1);
const itemsPerPage = 12;
const maxVisible = 5;

onMounted(async () => {
  try {
    const res = await axios.get("https://dummyjson.com/products");
    data.value = res.data.products.sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  } catch (err) {
    console.error(err);
  }
});

const totalPages = computed(() => Math.ceil(data.value.length / itemsPerPage));

const tableGrid = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return data.value
    .slice(start, start + itemsPerPage)
    .reduce((rows, item, i) => {
      if (i % 3 === 0) rows.push([]);
      rows[rows.length - 1].push(item);
      return rows;
    }, []);
});

const visiblePages = computed(() => {
  let start = Math.max(1, currentPage.value - Math.floor(maxVisible / 2));
  let end = Math.min(totalPages.value, start + maxVisible - 1);
  if (end - start + 1 < maxVisible) start = Math.max(1, end - maxVisible + 1);
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
});

const sortData = () =>
  data.value.sort((a, b) => a.title.localeCompare(b.title));
</script>

<style>
.container {
  max-width: 800px;
  margin: auto;
  text-align: center;
  font-family: sans-serif;
}
.data-table {
  width: 100%;
  margin-bottom: 20px;
  border-collapse: collapse;
}
.data-table th {
  background: #f2f2f2;
  cursor: pointer;
}
.pagination {
  display: flex;
  justify-content: center;
  gap: 5px;
  flex-wrap: wrap;
}
.pagination button {
  padding: 6px 12px;
  background: #ddd;
  border: none;
  cursor: pointer;
}
.pagination .active {
  background: skyblue;
  font-weight: bold;
}
.pagination button:disabled {
  background: #bbb;
  cursor: not-allowed;
}
</style>
