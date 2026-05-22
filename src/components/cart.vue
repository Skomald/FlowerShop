<script setup>
import usecart from '../composables/usecart'
import { computed } from 'vue'

const cart = usecart()

const totalsum = computed(() => {
  return cart.cartlist.value.reduce((sum, item) => {
    const price = Number(item.price.replace(/[^\d]/g, ''))
    return sum + price
  }, 0)
})

function removeitem(id) {
  cart.removefromcart(id)
}

function makeorder() {
  alert('заказ успешно оформлен')
  cart.clearcart()
}
</script>

<template>
  <div class="container">
    <h2 class="title">корзина заказов</h2>

    <div v-if="cart.cartlist.value.length > 0" class="cart-list">
      <div
        v-for="item in cart.cartlist.value"
        :key="item.id"
        class="card"
      >
        <img
          :src="item.image"
          :alt="item.title"
          class="card-image"
        >

        <div class="card-content">
          <h3 class="card-title">{{ item.title }}</h3>

          <p class="card-price">
            цена: {{ item.price }}
          </p>

          <p class="card-text">
            {{ item.subtitle }}
          </p>

          <button
            class="delete-btn"
            @click="removeitem(item.id)"
          >
            удалить из корзины
          </button>
        </div>
      </div>

      <div class="total">
        итоговая сумма: {{ totalsum }} ₽
      </div>

      <button
        class="order-btn"
        @click="makeorder"
      >
        оформить заказ
      </button>
    </div>

    <div v-else class="empty">
      корзина пуста
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 900px;
  margin: 30px auto;
  padding: 24px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 25px rgba(214, 51, 108, 0.10);
  border: 1px solid #ffe3ec;
}

.title {
  text-align: center;
  font-size: 26px;
  font-weight: 800;
  margin-bottom: 24px;
  color: #d6336c;
}

.cart-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.card {
  display: flex;
  gap: 18px;
  padding: 18px;
  border: 1px solid #ffe3ec;
  border-radius: 18px;
  background: #fff8fb;
  transition: 0.3s;
}

.card:hover {
  box-shadow: 0 8px 20px rgba(214, 51, 108, 0.08);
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
  display: flex;
  flex-direction: column;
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
  font-size: 14px;
  color: #666;
  line-height: 1.5;
}

.delete-btn {
  align-self: flex-start;
  border: none;
  border-radius: 12px;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  background: #d6336c;
  color: white;
  transition: 0.3s;
}

.delete-btn:hover {
  background: #b02557;
}

.total {
  margin-top: 10px;
  text-align: right;
  font-size: 20px;
  font-weight: 800;
  color: #111;
}

.order-btn {
  margin-top: 18px;
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 14px;
  background: #d6336c;
  color: white;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.3s;
}

.order-btn:hover {
  background: #b02557;
}

.empty {
  text-align: center;
  font-size: 18px;
  color: #666;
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

  .total {
    text-align: center;
  }
}
</style>