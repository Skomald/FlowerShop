<script setup>
</script>

<template>
  <div class="admin-page">
    <h2>Панель администратора</h2>

    <div class="admin-menu">
      <RouterLink :to="{ name: 'adminlist' }">
        Список товаров
      </RouterLink>

      <RouterLink :to="{ name: 'adminadd' }">
        Добавить товар
      </RouterLink>
    </div>

    <RouterView />
  </div>
</template>

<style scoped>
.admin-page {
  max-width: 1000px;
  margin: 30px auto;
  padding: 20px;
  background: white;
  border-radius: 16px;
}

.admin-menu {
  display: flex;
  gap: 16px;
  margin: 20px 0;
}

.admin-menu a {
  text-decoration: none;
  background: black;
  color: white;
  padding: 10px 14px;
  border-radius: 10px;
}
</style>