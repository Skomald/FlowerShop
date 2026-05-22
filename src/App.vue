<script setup>
import useUsers from './composables/useUsers'
import { useRouter } from 'vue-router'
import usecart from './composables/usecart'

const cart = usecart()
const user = useUsers()
const router = useRouter()

function logout() {
  user.logout()
  router.push('/')
}
function isAuth() {
  return user.curUserId.value !== null
}


function cartcount() {
  return cart.cartlist.value.length
}

</script>

<template>
  <header class="header">
    
    <RouterLink to="/" class="logo">
      <img src="/src/assets/logo.png" alt="logo">
      <span>Магазин цветов</span>
    </RouterLink>

    <nav class="menu">
      <RouterLink to="/">Каталог</RouterLink>
      <RouterLink :to="{ name: 'cart' }" class="cart-link">
  🛒 Корзина
  <span v-if="cartcount() > 0" class="cart-count">
    {{ cartcount() }}
  </span>
</RouterLink>
      <RouterLink :to="{ name: 'Registration' }">Регистрация</RouterLink>
      <RouterLink :to="{ name: 'Login' }">Вход</RouterLink>
      <!-- <RouterLink :to="{ name: 'adminlist' }">Админ</RouterLink> -->
       <button v-if="isAuth()" class="logout-btn" @click="logout">
       Выйти
      </button>
    </nav>

  </header>
      <main>
      <RouterView />
    </main>
</template>

<style>
.cart-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.cart-count {
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  background: #ff4d4d;
  color: white;
  font-size: 12px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.content{
  margin-top:40px;
}
.page {
  width: 100%;
  min-height: 120px;


  margin: 5 auto;
  padding: 5;

  display: flex;
  flex-direction: column;
  align-items: center;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 15px 40px;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);

  border-radius: 20px;
  margin: 20px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;

  text-decoration: none;
  color: white;
  font-size: 20px;
  font-weight: 800;
}

.logo img {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.menu {
  display: flex;
  gap: 25px;
}

.menu a {
  text-decoration: none;
  color: #ddd;
  font-size: 16px;
  font-weight: 600;
  padding: 8px 12px;
  border-radius: 10px;
  transition: 0.3s;
}

.menu a:hover {
  background: rgba(255,255,255,0.15);
  color: white;
}
.logout-btn {
  background: white;
  color: black;
  border: none;
  padding: 8px 12px;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.logout-btn:hover {
  background: #ddd;
}
</style>