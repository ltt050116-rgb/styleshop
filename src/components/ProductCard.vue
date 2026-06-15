<template>
    <div class="product-card" @click="goToDetail">
        <img :src="product.image" :alt="product.title">
        <div class="info">
            <h3>{{ product.title }}</h3>
            <p class="price">¥{{ product.price }}</p>
            <button @click="addToCart" class="add-btn">加入购物车</button>
        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cartStore'

const props = defineProps({product:Object})
const router =useRouter()
const cartStore =useCartStore()

const goToDetail=()=>router.push(`/product/${props.product.id}`)
const addToCart=()=>cartStore.addToCart(props.product)

</script>

<style scoped>
.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  transition: transform 0.3s;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-8px);
}

.product-card img {
  width: 100%;
  height: 280px;
  object-fit: cover;
}

.info {
  padding: 16px;
}

.price {
  font-size: 1.3rem;
  font-weight: bold;
  color: #e11d48;
  margin: 8px 0;
}

.add-btn {
  width: 100%;
  padding: 10px;
  background: #e11d48;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
</style>