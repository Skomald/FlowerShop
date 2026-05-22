<script setup>
import usegoods from '../composables/usegoods'

const goods = usegoods()
</script>

<template>
  <div class="glav">
    <a>Каталог букетов</a>

    <ul class="catalog">
      <li v-for="item in goods.goodslist.value" :key="item.id">
        <h3>{{ item.title }}</h3>
        <img :src="item.image" :alt="item.title">
        <p class="price">Цена: {{ item.price }}</p>

        <RouterLink :to="{ name: 'goodpage', params: { id: item.id } }">
          Подробнее
        </RouterLink>
      </li>
    </ul>
  </div>

  <footer class="footer">
    <div class="footer-block">
      <h4>О нас</h4>
      <p>
        Flower Shop — интернет-магазин свежих цветов и стильных букетов.
        Мы создаём букеты для праздников, подарков и особенных моментов.
      </p>
    </div>

    <div class="footer-block">
      <h4>Контакты</h4>
      <p>Телефон: +7 (900) 123-45-67</p>
      <p>Email: flowers@mail.ru</p>
      <p>Адрес: ул. Цветочная, 15</p>
    </div>

    <div class="footer-block">
      <h4>Документы</h4>
      <a href="#">Политика конфиденциальности</a>
      <a href="#">Пользовательское соглашение</a>
      <a href="#">Публичная оферта</a>
    </div>
  </footer>
</template>

<style>
.glav {
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 20px;
}

.glav > a {
  display: block;
  text-align: center;
  font-size: 30px;
  font-weight: 800;
  color: #d6336c;
  margin-bottom: 28px;
}

.catalog {
  list-style: none;
  padding: 0;
  margin: 0 auto 40px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  max-width: 1200px;
}

.catalog li {
  background: white;
  border: 1px solid #ffe3ec;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(214, 51, 108, 0.10);
  transition: 0.3s;
  display: flex;
  flex-direction: column;
}

.catalog li:hover {
  transform: translateY(-5px);
  box-shadow: 0 14px 30px rgba(214, 51, 108, 0.15);
}

.catalog img {
  width: 100%;
  height: 220px;
  object-fit: cover;
}

.catalog h3 {
  font-size: 20px;
  font-weight: 700;
  margin: 16px 16px 8px;
  color: #111;
}

.price {
  margin: 0 16px 18px;
  font-size: 15px;
  font-weight: 600;
  color: #555;
}

.catalog a {
  display: block;
  margin: auto 16px 20px;
  text-align: center;
  background: #d6336c;
  color: white;
  text-decoration: none;
  padding: 11px 16px;
  border-radius: 12px;
  font-weight: 700;
  transition: 0.3s;
}

.catalog a:hover {
  background: #b02557;
}

.footer {
  margin-top: 40px;
  padding: 32px;
  border-radius: 20px;
  background: #d6336c;
  color: white;
  display: flex;
  justify-content: space-between;
  gap: 28px;
  flex-wrap: wrap;
}

.footer-block {
  flex: 1;
  min-width: 220px;
}

.footer-block h4 {
  margin: 0 0 14px;
  font-size: 20px;
  font-weight: 800;
}

.footer-block p {
  margin: 8px 0;
  color: #ffeaf1;
  line-height: 1.6;
  font-size: 15px;
}

.footer-block a {
  display: block;
  margin: 8px 0;
  color: #ffeaf1;
  text-decoration: none;
  font-size: 15px;
}

.footer-block a:hover {
  color: white;
  text-decoration: underline;
}

@media (max-width: 900px) {
  .catalog {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .catalog {
    grid-template-columns: 1fr;
  }

  .glav > a {
    font-size: 24px;
  }

  .footer {
    padding: 24px 18px;
  }
}
</style>