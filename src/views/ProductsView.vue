<template>
  <div class="products-page">
    <h1>全部商品</h1>

    <div class="filters">
      <input 
        v-model="searchQuery"
        placeholder="搜索商品..." 
        class="search-input"
      >
    </div>

    <div class="products-grid">
      <ProductCard 
        v-for="product in filteredProducts" 
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useProductStore } from '../stores/productStore'
import ProductCard from '../components/ProductCard.vue'

import { useRoute,useRouter } from 'vue-router'

const productStore = useProductStore()
const searchQuery = ref('')

const route = useRoute()

const filteredProducts = computed(() => {

  const q =route.query.search?route.query.search: searchQuery.value.toLowerCase()

  if (!q) {return productStore.products}

  
  return productStore.products.filter(p => 
    p.title.toLowerCase().includes(q) || 
    p.category.toLowerCase().includes(q)
  )

  
})


</script>

<style scoped>
.products-page {
  max-width: 1280px;
  margin: 0 auto;
  padding: 2rem;
}

.filters {
  margin-bottom: 2rem;
}

.search-input {
  width: 100%;
  max-width: 500px;
  padding: 14px 20px;
  border: 2px solid #e5e7eb;
  border-radius: 9999px;
  font-size: 1.1rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
}
</style>