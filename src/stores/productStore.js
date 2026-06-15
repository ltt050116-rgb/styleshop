import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useProductStore = defineStore('product', () => {
  const products = ref([
    { id: 1, title: "夏季连衣裙", price: 299, image: "https://picsum.photos/id/1015/400/400", category: "女装", desc: "轻盈舒适的夏季连衣裙" },
    { id: 2, title: "白色运动鞋", price: 459, image: "https://picsum.photos/id/201/400/400", category: "鞋类", desc: "简约百搭运动鞋" },
    { id: 3, title: "牛仔外套", price: 399, image: "https://picsum.photos/id/133/400/400", category: "男装", desc: "经典复古牛仔外套" },
    { id: 4, title: "真皮手提包", price: 899, image: "https://picsum.photos/id/180/400/400", category: "配饰", desc: "高品质真皮手袋" },
    // 可以继续添加更多商品...
  ])

  const getProductById =(id)=>products.value.find(p=>p.id===Number(id))
  const getProductBycategory =(category)=>products.value.find(p=>p.category===category)

  return {products, getProductById,getProductBycategory}
})
