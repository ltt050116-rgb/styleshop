<template>
  <div class="cart-page">
    <h1>购物车</h1>
    
    <div v-if="cartStore.cart.length === 0" class="empty-cart">
      <p>购物车是空的～</p>
      <router-link to="/products">去逛逛</router-link>
    </div>

    <div v-else class="cart-items">
      <div v-for="item in cartStore.cart" :key="item.id" class="cart-item">
        <img :src="item.image" :alt="item.title">
        <div class="item-info">
          <h3>{{ item.title }}</h3>
          <p>¥{{ item.price }}</p>
        </div>
        
        <div class="quantity">
          <button @click="changeQuantity(item.id, item.quantity - 1)">-</button>
          <span>{{ item.quantity }}</span>
          <button @click="changeQuantity(item.id, item.quantity + 1)">+</button>
        </div>

        <button @click="removeItem(item.id)" class="remove-btn">删除</button>
      </div>

      <div class="cart-summary">
        <h2>总计：¥{{ cartStore.totalPrice }}</h2>
        <button class="checkout-btn">去结算</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cartStore'

const cartStore = useCartStore()

const changeQuantity = (id, qty) => {
  cartStore.changeQuantity(id, qty)
}

const removeItem = (id) => {
  if (confirm('确定删除此商品？')) {
    cartStore.removeFromCart(id)
  }
}
</script>

<style scoped>
/* 样式可自行补充或让我帮你优化 */
.cart-item {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 15px;
  background: white;
  margin-bottom: 15px;
  border-radius: 12px;
}

.cart-summary {
  margin-top: 30px;
  text-align: right;
}

.checkout-btn {
  background: #e11d48;
  color: white;
  padding: 16px 40px;
  font-size: 1.2rem;
  border: none;
  border-radius: 12px;
  margin-top: 15px;
}
</style>