import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', () => {
  const cart=ref([])

  const totalItems = computed(()=>cart.value.reduce((sum,item)=>sum+item.quantity,0))
  const totalPrice = computed(()=>cart.value.reduce((sum,item)=>sum+item.price*item.quantity,0))
  
  const addToCart=(product)=>{
    const existing =cart.value.find(item => item.id === product.id)
    if(existing){
      existing.quantity++
    }else{
      cart.value.push({...product,quantity:1})
    }
  }
  
   const removeFromCart = (id) => {
    cart.value = cart.value.filter(item => item.id !== id)
  }

  const changeQuantity = (id,quantity)=>{
    const item = cart.value.find(i=>i.id===id)
    if(item)item.quantity=Math.max(1,quantity)
  }

  return { cart, totalItems, totalPrice, addToCart, removeFromCart, changeQuantity }
})
