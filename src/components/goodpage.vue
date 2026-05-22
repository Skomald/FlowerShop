<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import usegoods from '../composables/usegoods'
import usecart from '../composables/usecart'

const showmessage = ref(false)

const cart = usecart()
const route = useRoute()
const goods = usegoods()

const good = goods.findgood(route.params.id)

const curslide = ref(1)

function addtocart() {
  cart.addtocart(good)

  showmessage.value = true

  setTimeout(() => {
    showmessage.value = false
  }, 2000)
}

function nextslide() {
  if (!good) return

  if (curslide.value === good.slides.length) {
    curslide.value = 1
  } else {
    curslide.value++
  }
}

function backslide() {
  if (!good) return

  if (curslide.value === 1) {
    curslide.value = good.slides.length
  } else {
    curslide.value--
  }
}

const curposition = computed(() => {
  return `-${(curslide.value - 1) * 100}%`
})
</script>

<template>
  <div v-if="good" class="nachalo">
    <h2 class="title">{{ good.title }}</h2>
    <p class="subtitle">{{ good.subtitle }}</p>

    <div class="slider-container">
      <div class="wrapper">
        <button class="arrow left" @click="backslide">&#10094;</button>

        <div class="slider" :style="{ left: curposition }">
          <div
            class="slide"
            v-for="(slide, index) in good.slides"
            :key="index"
          >
            <img :src="slide.image" class="slide-img" :alt="good.title" />
            <div class="slide-text">{{ slide.text }}</div>
          </div>
        </div>

        <button class="arrow right" @click="nextslide">&#10095;</button>
      </div>
    </div>

    <button class="book-btn" @click="addtocart">
      Добавить в корзину
    </button>

    <div v-if="showmessage" class="success-msg">
      Товар добавлен в корзину
    </div>

    <div class="info-block">
      <h3>{{ good.abouttitle }}</h3>
      <p>{{ good.abouttext }}</p>

      <h3>{{ good.stepstitle }}</h3>
      <ul>
        <li v-for="(step, index) in good.steps" :key="index">
          {{ step }}
        </li>
      </ul>

      <h3>{{ good.resulttitle }}</h3>
      <p>{{ good.resulttext }}</p>
    </div>

    <footer class="footer">
      <div class="footer-block">
        <h4>О нас</h4>
        <p>
          Цветочный магазин — свежие букеты, цветочные композиции
          и доставка цветов. Создаем красоту для ваших особенных моментов.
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
  </div>

  <div v-else class="notfound">
    <h2>Товар не найден</h2>
  </div>
</template>

<style scoped>
.success-msg {
  margin-top: 10px;
  padding: 10px 14px;
  border-radius: 10px;
  background: #e8f5e9;
  color: #2e7d32;
  font-weight: 600;
  text-align: center;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.nachalo {
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px 30px;
  background: #d63384;
  border-radius: 20px;
  color: white;
}

.title {
  margin: 0;
  font-size: 26px;
  font-weight: 800;
}

.subtitle {
  margin: 8px 0 20px;
  color: #ffe3f0;
}

.slider-container {
  margin: 10px 0 25px;
}

.wrapper {
  position: relative;
  width: 720px;
  height: 420px;
  margin: 0 auto;
  overflow: hidden;
  border-radius: 16px;
}

.slider {
  display: flex;
  position: relative;
  left: 0;
  transition: left 0.5s ease;
}

.slide {
  min-width: 720px;
  height: 420px;
  position: relative;
}

.slide-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.slide-text {
  position: absolute;
  left: 14px;
  bottom: 14px;
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.45);
  font-size: 14px;
  font-weight: 600;
}

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
  color: white;
  font-size: 28px;
  border: none;
  cursor: pointer;
  z-index: 10;
}

.arrow:hover {
  background: rgba(255, 255, 255, 0.4);
}

.left {
  left: 10px;
}

.right {
  right: 10px;
}

.book-btn {
  display: block;
  margin: 20px auto;
  padding: 14px 20px;
  border: none;
  border-radius: 14px;
  background: white;
  color: #d63384;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.25s;
}

.book-btn:hover {
  background: #ffe3f0;
}

.info-block {
  text-align: left;
  max-width: 900px;
  margin: 0 auto;
  line-height: 1.6;
}

.info-block h3 {
  margin: 18px 0 8px;
  font-size: 18px;
  font-weight: 800;
}

.info-block p {
  margin: 0 0 10px;
  color: #fff5fa;
}

.info-block ul {
  margin: 0 0 10px;
  padding-left: 18px;
  color: #fff5fa;
}

.footer {
  margin-top: 40px;
  padding: 25px 30px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.12);
  color: white;
  border-radius: 18px;
  display: flex;
  justify-content: space-between;
  gap: 30px;
}

.footer-block {
  max-width: 320px;
}

.footer-block h4 {
  margin: 0 0 10px;
  font-size: 16px;
  font-weight: 800;
}

.footer-block p {
  margin: 6px 0;
  color: #fff0f7;
  line-height: 1.5;
  font-size: 14px;
}

.footer-block a {
  display: block;
  margin: 6px 0;
  color: #fff0f7;
  text-decoration: none;
  font-size: 14px;
}

.footer-block a:hover {
  color: white;
  text-decoration: underline;
}

.notfound {
  max-width: 700px;
  margin: 80px auto;
  background: white;
  padding: 40px;
  border-radius: 20px;
  text-align: center;
  font-size: 20px;
}

@media (max-width: 900px) {
  .wrapper {
    width: 100%;
    height: 320px;
  }

  .slide {
    min-width: 100%;
    height: 320px;
  }

  .left {
    left: 8px;
  }

  .right {
    right: 8px;
  }

  .footer {
    flex-direction: column;
  }

  .footer-block {
    max-width: 100%;
  }
}
</style>