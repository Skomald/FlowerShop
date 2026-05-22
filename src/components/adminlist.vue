<script setup>
import usegoods from '../composables/usegoods'

const goods = usegoods()

function deleteitem(id) {
  const agree = confirm('Вы точно хотите удалить товар?')

  if (agree) {
    goods.deletegood(id)
  }
}
</script>

<template>
  <div class="container">
    <h2 class="title">Управление товарами</h2>

    <div v-if="goods.goodslist.value.length > 0" class="goods-list">
      <div
        v-for="item in goods.goodslist.value"
        :key="item.id"
        class="card"
      >
        <img :src="item.image" :alt="item.title" class="card-image">

        <div class="card-content">
          <h3 class="card-title">{{ item.title }}</h3>
          <p class="card-price">цена: {{ item.price }}</p>
          <p class="card-text">{{ item.subtitle }}</p>

          <div class="buttons">
            <RouterLink
              class="edit-btn"
              :to="{ name: 'adminedit', params: { id: item.id } }"
            >
              Редактировать
            </RouterLink>

            <button class="delete-btn" @click="deleteitem(item.id)">
              Удалить
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="empty">
      Товары пока не добавлены
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 1000px;
  margin: 40px auto;
  padding: 30px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
}

.title {
  text-align: center;
  font-size: 28px;
  font-weight: 800;
  margin-bottom: 25px;
  color: #111;
}

.goods-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.card {
  display: flex;
  gap: 20px;
  padding: 18px;
  border: 1px solid #e0e0e0;
  border-radius: 18px;
  background: #fafafa;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
}

.card-image {
  width: 180px;
  height: 140px;
  object-fit: cover;
  border-radius: 14px;
  flex-shrink: 0;
}

.card-content {
  flex: 1;
}

.card-title {
  margin: 0 0 8px;
  font-size: 22px;
  font-weight: 800;
  color: #111;
}

.card-price {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 700;
  color: #444;
}

.card-text {
  margin: 0 0 18px;
  font-size: 15px;
  color: #666;
}

.buttons {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.edit-btn,
.delete-btn {
  border: none;
  border-radius: 12px;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  text-decoration: none;
  transition: 0.25s;
}

.edit-btn {
  background: black;
  color: white;
}

.edit-btn:hover {
  background: #2a2a2a;
}

.delete-btn {
  background: #d32f2f;
  color: white;
}

.delete-btn:hover {
  background: #b71c1c;
}

.empty {
  text-align: center;
  font-size: 18px;
  color: #555;
  padding: 30px 0;
}

@media (max-width: 700px) {
  .card {
    flex-direction: column;
  }

  .card-image {
    width: 100%;
    height: 220px;
  }
}
</style>