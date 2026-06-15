<template>
  <div class="detail-page" v-if="product">
    <button @click="goBack" class="back-btn">← 返回</button>
    
    <div class="detail-content">
      <div class="image-section">
        <img :src="product.image" :alt="product.title">
      </div>
      
      <div class="info-section">
        <h1>{{ product.title }}</h1>
        <p class="price">¥ {{ product.price }}</p>
        <p class="category">{{ product.category }}</p>
        <p class="desc">{{ product.desc }}</p>

        <button @click="addToCart" class="add-to-cart-btn">
          加入购物车
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '../stores/productStore'
import { useCartStore } from '../stores/cartStore'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const cartStore = useCartStore()

const product = computed(() => 
  productStore.getProductById(route.params.id)
)

const addToCart = () => {
  if (product.value) {
    cartStore.addToCart(product.value)
    alert('✅ 已加入购物车！')
  }
}

const goBack = () => router.back()
</script>

<style scoped>
.detail-page {
  max-width: 1100px;
  margin: 2rem auto;
  padding: 0 2rem;
}

.detail-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

.image-section img {
  width: 100%;
  border-radius: 16px;
}

.info-section h1 {
  font-size: 2.2rem;
  margin-bottom: 1rem;
}

.price {
  font-size: 2rem;
  color: #e11d48;
  font-weight: bold;
}

.add-to-cart-btn {
  margin-top: 2rem;
  width: 100%;
  padding: 16px;
  background: #e11d48;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.2rem;
  cursor: pointer;
}

.back-btn {
  margin-bottom: 1rem;
  background: none;
  border: none;
  font-size: 1.1rem;
  cursor: pointer;
}
</style>