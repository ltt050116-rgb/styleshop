<template>
    <div class="home">
        <!-- 英雄区 -->
         <div class="hero">
            <h1>StyleShop</h1>
            <p>发现你的时尚风格</p>
            <router-link to="/produts" class="shop-btn">立刻购物</router-link>
         </div>
         <Carousel 
            :slides="bannerSlides" 
            class="hero-carousel"
            />

         <!-- 推荐商品 -->
    <div class="section">
      <h2>热门推荐</h2>
      <div class="products-grid">
        <ProductCard 
          v-for="product in featuredProducts" 
          :key="product.id"
          :product="product"
        />
      </div>
    </div>

    

    </div>
</template>

<script setup> 
import { computed } from 'vue'
import { useProductStore } from '../stores/productStore'
import ProductCard from '../components/ProductCard.vue'
import Carousel from '@/components/Carousel.vue'

const productStore = useProductStore()
const featuredProducts = computed(() => productStore.products.slice(0, 4))



const bannerSlides = [
  {
    image: "https://picsum.photos/id/1015/1200/600",
    title: "夏季新品",
    desc: "轻盈时尚，尽显夏日风采"
  },
  {
    image: "https://picsum.photos/id/201/1200/600",
    title: "潮流鞋靴",
    desc: "一步一型，定义你的风格"
  },
  {
    image: "https://picsum.photos/id/133/1200/600",
    title: "限时特惠",
    desc: "全场精选商品低至 5 折"
  }
]
</script>

<style scoped>
.hero {
  height: 500px;
  background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://picsum.photos/id/1015/1200/600');
  background-size: cover;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  text-align: center;
}

.shop-btn {
  margin-top: 20px;
  padding: 14px 40px;
  background: #e11d48;
  color: white;
  border-radius: 50px;
  text-decoration: none;
  font-size: 1.2rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
  margin-top: 30px;
}
</style>