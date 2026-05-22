<script setup>
import { reactive } from 'vue'
import useUsers from '../composables/useUsers'
import { useRouter } from 'vue-router'

const a = useUsers()
const router = useRouter()

function logoutUser() {
  a.logout()
  router.push('/')
}
</script>

<template>
  <div>
    <h2>Список пользователей</h2>

    <div v-for="value in a.userList.value" :key="value.id">
      <div>Имя: {{ value.name }}</div>
      <div>ID: {{ value.id }}</div>
      <div>Логин: {{ value.login }}</div>
      <div>Почта: {{ value.email }}</div>
      <hr>
    </div>

    <button @click="logoutUser">Выйти</button>
  </div>
</template>

<style scoped>
</style>