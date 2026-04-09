
<script>
export default {
  name: 'Header',
  data() {
    return {
      searchText: ''
    }
  },

}
</script>

<template>
    <header class="header">
      <div class="logo">
        <h1>MORENT</h1>
      </div>
  
      <div class="search" >
    
       
        <input 
          type="text" 
          placeholder="Search something here"
          
          v-model="searchText"
        >
      </div>
  
      <div class="icons">
        <div class="img-like"><img src="/public/images/Like.png" alt=""></div>
        <div class="notification-img"><img src="/public/images/notification.png" alt=""></div>
        <div class="settings"><img src="/public/images/settings.png" alt=""></div>
        <div class="ava"><img src="/public/images/ava.png" alt=""></div>
   
      </div>
    </header>
  </template>
  

  
  <style scoped>
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 50px;
    background: white;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  }
  
  .logo h1 {
    color: #3563E9;
    margin: 0;
    font-size: 28px;
  }
  
  .search input {
    width: 400px;
    padding: 12px 20px;
    border: 1px solid #ddd;
    border-radius: 50px;
    font-size: 14px;
    outline: none;

  }
  
  .search input:focus {
    border-color: #3563E9;
  }
  
  .icons {
    display: flex;
    gap: 15px;
    align-items: center;
  }
  
  .icons button {
    background: none;
    border: none;
    font-size: 22px;
    cursor: pointer;
    padding: 8px;
  }
  
  .avatar {
    width: 40px;
    height: 40px;
    background: #3563E9;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 20px;
  }
  </style>