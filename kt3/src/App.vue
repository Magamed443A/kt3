<template>
    <div class="app">
      <Header />
      <CarList />
    </div>
  </template>
  
  <script>
  import Header from './components/Header.vue'
  import CarList from './components/CarList.vue'
  
  export default {
    components: {
      Header,
      CarList
    }
  }
  </script>
  
  <style scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  .app {
    width: 100%;
    min-height: 100vh;
    background: #f6f7f9;
  }
  </style>