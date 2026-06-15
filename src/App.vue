<template>
  <div class="app">
    <Header/>
    <main>
      <router-view/>
    </main>
  </div>
</template>


<script setup>
  import Header from './components/Header.vue'
</script>


<style scoped>
.app {
  min-height: 100vh;
  background: #f9fafb;
}</style>
