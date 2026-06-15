<template>
    <header class="header">
        <div class="header-content">
            <!-- logo -->
             <div class="logo" @click="goHme">
                时尚商城</div>
        </div>

        <!-- 导航 -->
         <nav class="nav">
            <router-link to="/">首页</router-link>
            <router-link to="/products">商品</router-link>
         </nav>

         <!-- 右侧操作 -->
          <div class="actions">
            <div class="search-bar">
                <input v-model="searchQuery" 
                @keyup.enter="handleSearch"
                placeHolder="搜索商品"
                 type="text">
            </div>

            <router-link to="/cart" class="cart-icon">
                🛒
                <span v-if="cartStore.totalItems>0" 
                    class="cart-count">
                {{ cartStore.totalItems }}</span>
            </router-link>
          </div>
    </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cartStore'

const router=useRouter()
const cartStore=useCartStore()
const searchQuery=ref('')

const goHme=()=>router.push('/')

const handleSearch =()=>{
    if(searchQuery.value.trim()){
        router.push(`/products/?search=${encodeURIComponent(searchQuery.value)}`)
        searchQuery.value=''
    }
}


</script>

<style scoped>
.header {
  background: white;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1280px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-size: 1.8rem;
  font-weight: bold;
  color: #e11d48;
  cursor: pointer;
}

.nav a {
  margin: 0 1.2rem;
  text-decoration: none;
  color: #374151;
  font-weight: 500;
}

.nav a.router-link-active {
  color: #e11d48;
  font-weight: 600;
}

.actions {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.search-bar input {
  padding: 8px 16px;
  width: 260px;
  border: 2px solid #e5e7eb;
  border-radius: 9999px;
  font-size: 1rem;
}

.search-bar input:focus {
  outline: none;
  border-color: #e11d48;
}

.cart-icon {
  position: relative;
  font-size: 1.5rem;
  cursor: pointer;
  text-decoration: none;
}

.cart-count {
  position: absolute;
  top: -6px;
  right: -8px;
  background: #e11d48;
  color: white;
  font-size: 0.75rem;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>