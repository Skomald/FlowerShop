<script setup>
import { reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import usegoods from '../composables/usegoods'

const goods = usegoods()
const route = useRoute()
const router = useRouter()

const currentgood = goods.findgood(route.params.id)

const inputs = reactive({
  title: currentgood ? currentgood.title : '',
  subtitle: currentgood ? currentgood.subtitle : '',
  price: currentgood ? currentgood.price : '',
  image: currentgood ? currentgood.image : '',

  slide1image: currentgood ? currentgood.slides?.[0]?.image || '' : '',
  slide1text: currentgood ? currentgood.slides?.[0]?.text || '' : '',
  slide2image: currentgood ? currentgood.slides?.[1]?.image || '' : '',
  slide2text: currentgood ? currentgood.slides?.[1]?.text || '' : '',
  slide3image: currentgood ? currentgood.slides?.[2]?.image || '' : '',
  slide3text: currentgood ? currentgood.slides?.[2]?.text || '' : '',

  abouttitle: currentgood ? currentgood.abouttitle : '',
  abouttext: currentgood ? currentgood.abouttext : '',

  stepstitle: currentgood ? currentgood.stepstitle : '',
  steps: currentgood ? currentgood.steps.join('\n') : '',

  resulttitle: currentgood ? currentgood.resulttitle : '',
  resulttext: currentgood ? currentgood.resulttext : ''
})

const errors = reactive({
  title: '',
  subtitle: '',
  price: '',
  image: '',

  slide1image: '',
  slide1text: '',
  slide2image: '',
  slide2text: '',
  slide3image: '',
  slide3text: '',

  abouttitle: '',
  abouttext: '',
  stepstitle: '',
  steps: '',
  resulttitle: '',
  resulttext: ''
})

function handleFileUpload(event, fieldname) {
  const file = event.target.files[0]
  if (!file) return

  const reader = new FileReader()

  reader.onload = () => {
    inputs[fieldname] = reader.result
  }

  reader.readAsDataURL(file)
}

function savegood() {
  let flag = true

  for (const key in errors) {
    errors[key] = ''
  }

  if (!inputs.title.trim()) {
    errors.title = 'Введите название букета'
    flag = false
  }

  if (!inputs.subtitle.trim()) {
    errors.subtitle = 'Введите краткое описание'
    flag = false
  }

  if (!inputs.price.trim()) {
    errors.price = 'Введите цену'
    flag = false
  }

  if (!inputs.image.trim()) {
    errors.image = 'Добавьте фото букета'
    flag = false
  }

  if (!inputs.slide1image.trim()) {
    errors.slide1image = 'Добавьте фото для 1 изображения'
    flag = false
  }

  if (!inputs.slide1text.trim()) {
    errors.slide1text = 'Введите подпись для 1 изображения'
    flag = false
  }

  if (!inputs.slide2image.trim()) {
    errors.slide2image = 'Добавьте фото для 2 изображения'
    flag = false
  }

  if (!inputs.slide2text.trim()) {
    errors.slide2text = 'Введите подпись для 2 изображения'
    flag = false
  }

  if (!inputs.slide3image.trim()) {
    errors.slide3image = 'Добавьте фото для 3 изображения'
    flag = false
  }

  if (!inputs.slide3text.trim()) {
    errors.slide3text = 'Введите подпись для 3 изображения'
    flag = false
  }

  if (!inputs.abouttitle.trim()) {
    errors.abouttitle = 'Введите заголовок описания'
    flag = false
  }

  if (!inputs.abouttext.trim()) {
    errors.abouttext = 'Введите описание букета'
    flag = false
  }

  if (!inputs.stepstitle.trim()) {
    errors.stepstitle = 'Введите заголовок состава'
    flag = false
  }

  if (!inputs.steps.trim()) {
    errors.steps = 'Введите состав букета'
    flag = false
  }

  if (!inputs.resulttitle.trim()) {
    errors.resulttitle = 'Введите заголовок доставки'
    flag = false
  }

  if (!inputs.resulttext.trim()) {
    errors.resulttext = 'Введите информацию о доставке'
    flag = false
  }

  if (!flag) return

  goods.updategood(route.params.id, {
    title: inputs.title,
    subtitle: inputs.subtitle,
    price: inputs.price,
    image: inputs.image,

    slides: [
      {
        image: inputs.slide1image,
        text: inputs.slide1text
      },
      {
        image: inputs.slide2image,
        text: inputs.slide2text
      },
      {
        image: inputs.slide3image,
        text: inputs.slide3text
      }
    ],

    abouttitle: inputs.abouttitle,
    abouttext: inputs.abouttext,
    stepstitle: inputs.stepstitle,
    steps: inputs.steps.split('\n').filter(item => item.trim() !== ''),
    resulttitle: inputs.resulttitle,
    resulttext: inputs.resulttext
  })

  router.push({ name: 'adminlist' })
}
</script>

<template>
  <div class="container" v-if="currentgood">
    <h2 class="title">Редактирование товара</h2>

    <div class="form-group">
      <label>Название букета</label>
      <input class="input" v-model="inputs.title" type="text">
      <div class="error">{{ errors.title }}</div>
    </div>

    <div class="form-group">
      <label>Краткое описание</label>
      <input class="input" v-model="inputs.subtitle" type="text">
      <div class="error">{{ errors.subtitle }}</div>
    </div>

    <div class="form-group">
      <label>Цена</label>
      <input class="input" v-model="inputs.price" type="text">
      <div class="error">{{ errors.price }}</div>
    </div>

    <div class="form-group">
      <label>Фото букета (ссылка)</label>
      <input class="input" v-model="inputs.image" type="text">
      <div class="error">{{ errors.image }}</div>
    </div>

    <div class="form-group">
      <label>Или загрузить файл</label>
      <input
        class="input-file"
        type="file"
        accept="image/*"
        @change="(e) => handleFileUpload(e, 'image')"
      >
    </div>

    <h3 class="section-title">Галерея товара</h3>

    <div class="form-group">
      <label>Фото 1 (ссылка)</label>
      <input class="input" v-model="inputs.slide1image" type="text">
      <div class="error">{{ errors.slide1image }}</div>
    </div>

    <div class="form-group">
      <label>Подпись 1</label>
      <input class="input" v-model="inputs.slide1text" type="text">
      <div class="error">{{ errors.slide1text }}</div>
    </div>

    <div class="form-group">
      <label>Фото 2 (ссылка)</label>
      <input class="input" v-model="inputs.slide2image" type="text">
      <div class="error">{{ errors.slide2image }}</div>
    </div>

    <div class="form-group">
      <label>Подпись 2</label>
      <input class="input" v-model="inputs.slide2text" type="text">
      <div class="error">{{ errors.slide2text }}</div>
    </div>

    <div class="form-group">
      <label>Фото 3 (ссылка)</label>
      <input class="input" v-model="inputs.slide3image" type="text">
      <div class="error">{{ errors.slide3image }}</div>
    </div>

    <div class="form-group">
      <label>Подпись 3</label>
      <input class="input" v-model="inputs.slide3text" type="text">
      <div class="error">{{ errors.slide3text }}</div>
    </div>

    <h3 class="section-title">Описание букета</h3>

    <div class="form-group">
      <label>Заголовок блока</label>
      <input class="input" v-model="inputs.abouttitle" type="text">
      <div class="error">{{ errors.abouttitle }}</div>
    </div>

    <div class="form-group">
      <label>Описание</label>
      <textarea class="input textarea" v-model="inputs.abouttext"></textarea>
      <div class="error">{{ errors.abouttext }}</div>
    </div>

    <h3 class="section-title">Состав букета</h3>

    <div class="form-group">
      <label>Заголовок состава</label>
      <input class="input" v-model="inputs.stepstitle" type="text">
      <div class="error">{{ errors.stepstitle }}</div>
    </div>

    <div class="form-group">
      <label>Состав (каждый пункт с новой строки)</label>
      <textarea class="input textarea" v-model="inputs.steps"></textarea>
      <div class="error">{{ errors.steps }}</div>
    </div>

    <h3 class="section-title">Доставка и результат</h3>

    <div class="form-group">
      <label>Заголовок доставки</label>
      <input class="input" v-model="inputs.resulttitle" type="text">
      <div class="error">{{ errors.resulttitle }}</div>
    </div>

    <div class="form-group">
      <label>Информация о доставке</label>
      <textarea class="input textarea" v-model="inputs.resulttext"></textarea>
      <div class="error">{{ errors.resulttext }}</div>
    </div>

    <button class="btn" @click="savegood">
      Сохранить изменения
    </button>
  </div>

  <div v-else class="notfound">
    <h2>Товар не найден</h2>
  </div>
</template>

<style scoped>
.container {
  max-width: 700px;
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

.section-title {
  margin: 28px 0 14px;
  font-size: 20px;
  font-weight: 800;
  color: #111;
}

.form-group {
  margin-bottom: 18px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-size: 15px;
  font-weight: 700;
  color: #222;
}

.input {
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  border: 1px solid #d8d8d8;
  border-radius: 12px;
  font-size: 15px;
  outline: none;
  transition: 0.25s;
  background: white;
  color: #111;
}

.input:focus {
  border-color: #888;
  box-shadow: 0 0 0 4px rgba(0, 0, 0, 0.08);
}

.input-file {
  width: 100%;
  box-sizing: border-box;
  padding: 8px 0;
  font-size: 14px;
}

.textarea {
  min-height: 110px;
  resize: vertical;
}

.error {
  min-height: 18px;
  margin-top: 6px;
  font-size: 13px;
  color: #c62828;
}

.btn {
  width: 100%;
  margin-top: 14px;
  padding: 14px 16px;
  border: none;
  border-radius: 14px;
  background: black;
  color: white;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.25s;
}

.btn:hover {
  background: #2a2a2a;
}

.notfound {
  max-width: 500px;
  margin: 60px auto;
  padding: 30px;
  background: white;
  border-radius: 18px;
  text-align: center;
  font-size: 20px;
}
</style>