import { ref } from 'vue'

import flower1 from '../assets/flower1.jpg'
import flower2 from '../assets/flower2.jpg'
import flower3 from '../assets/flower3.jpg'

import tulip1 from '../assets/tulip1.jpg'
import tulip2 from '../assets/tulip2.jpg'
import tulip3 from '../assets/tulip3.jpg'

import wedding1 from '../assets/wedding1.jpg'
import wedding2 from '../assets/wedding2.jpg'
import wedding3 from '../assets/wedding3.jpg'

import box1 from '../assets/box1.jpg'
import box2 from '../assets/box2.jpg'
import box3 from '../assets/box3.jpg'

import gift1 from '../assets/gift1.jpg'
import gift2 from '../assets/gift2.jpg'
import gift3 from '../assets/gift3.jpg'

import love1 from '../assets/love1.jpg'
import love2 from '../assets/love2.jpg'
import love3 from '../assets/love3.jpg'

const goodslist = ref([
  {
    id: 1,
    title: 'Букет из роз',
    subtitle: 'Красные розы • Свежие цветы • Подарочная упаковка',
    price: '2500 ₽',
    image: flower1,

    slides: [
      {
        image: flower1,
        text: 'Элегантный букет из свежих красных роз'
      },
      {
        image: flower2,
        text: 'Идеальный подарок для любимого человека'
      },
      {
        image: flower3,
        text: 'Подарочная упаковка включена'
      }
    ],

    abouttitle: 'Описание букета',
    abouttext:
      'Букет из свежих красных роз — классический подарок для выражения любви, внимания и заботы. Подходит для любого важного события.',

    stepstitle: 'Как оформляется заказ?',
    steps: [
      'Вы выбираете букет на сайте.',
      'Указываете адрес доставки и удобное время.',
      'Мы собираем свежий букет вручную.',
      'Курьер доставляет заказ получателю.'
    ],

    resulttitle: 'Доставка и результат',
    resulttext:
      'Доставка осуществляется в течение 2–3 часов. Вы получаете красивый свежий букет в подарочной упаковке.'
  },

  {
    id: 2,
    title: 'Букет тюльпанов',
    subtitle: 'Весенние цветы • Яркие цвета • Нежный подарок',
    price: '1800 ₽',
    image: tulip1,

    slides: [
      {
        image: tulip1,
        text: 'Яркие весенние тюльпаны'
      },
      {
        image: tulip2,
        text: 'Идеально для праздников'
      },
      {
        image: tulip3,
        text: 'Свежесть и аромат'
      }
    ],

    abouttitle: 'Описание букета',
    abouttext:
      'Букет из тюльпанов — нежный и красивый подарок для весеннего настроения. Отлично подходит для поздравлений и сюрпризов.',

    stepstitle: 'Как оформляется заказ?',
    steps: [
      'Выбираете количество цветов.',
      'Добавляете открытку при желании.',
      'Подтверждаете заказ.',
      'Мы доставляем букет по адресу.'
    ],

    resulttitle: 'Доставка и результат',
    resulttext:
      'Быстрая доставка в день заказа. Букет приезжает свежим и красиво оформленным.'
  },

  {
    id: 3,
    title: 'Свадебный букет',
    subtitle: 'Нежность • Элегантность • Для невесты',
    price: '4500 ₽',
    image: wedding1,

    slides: [
      {
        image: wedding1,
        text: 'Изящный свадебный букет'
      },
      {
        image: wedding2,
        text: 'Подбирается индивидуально'
      },
      {
        image: wedding3,
        text: 'Идеально для свадебного образа'
      }
    ],

    abouttitle: 'Описание букета',
    abouttext:
      'Свадебный букет создаётся индивидуально под стиль невесты, платье и оформление свадьбы. Используются только свежие цветы премиум-класса.',

    stepstitle: 'Как оформляется заказ?',
    steps: [
      'Обсуждаем стиль и пожелания.',
      'Подбираем цветы и оформление.',
      'Согласовываем финальный вариант.',
      'Готовим букет к важному дню.'
    ],

    resulttitle: 'Доставка и результат',
    resulttext:
      'Букет доставляется точно к нужному времени и полностью соответствует вашему свадебному образу.'
  },

  {
    id: 4,
    title: 'Цветы в коробке',
    subtitle: 'Премиум • Стильный подарок • Уникальный дизайн',
    price: '3200 ₽',
    image: box1,

    slides: [
      {
        image: box1,
        text: 'Стильное оформление в коробке'
      },
      {
        image: box2,
        text: 'Современный премиум-подарок'
      },
      {
        image: box3,
        text: 'Подходит для любого праздника'
      }
    ],

    abouttitle: 'Описание букета',
    abouttext:
      'Цветы в коробке — современный и стильный вариант подарка, который долго сохраняет свежесть и выглядит особенно эффектно.',

    stepstitle: 'Как оформляется заказ?',
    steps: [
      'Вы выбираете размер композиции.',
      'Добавляете пожелания по цветам.',
      'Мы собираем композицию вручную.',
      'Доставляем готовый подарок.'
    ],

    resulttitle: 'Доставка и результат',
    resulttext:
      'Композиция доставляется в красивой коробке и сохраняет свежесть значительно дольше обычного букета.'
  },

  {
    id: 5,
    title: 'Подарочная композиция',
    subtitle: 'Цветы + декор • Праздничное оформление',
    price: '3900 ₽',
    image: gift1,

    slides: [
      {
        image: gift1,
        text: 'Цветочная композиция с декором'
      },
      {
        image: gift2,
        text: 'Идеально для подарка'
      },
      {
        image: gift3,
        text: 'Уникальное оформление'
      }
    ],

    abouttitle: 'Описание композиции',
    abouttext:
      'Подарочная композиция сочетает свежие цветы, декоративные элементы и праздничное оформление. Подходит для дней рождения и особых событий.',

    stepstitle: 'Как оформляется заказ?',
    steps: [
      'Выбираете стиль композиции.',
      'Уточняете повод подарка.',
      'Мы собираем индивидуальное оформление.',
      'Организуем доставку.'
    ],

    resulttitle: 'Доставка и результат',
    resulttext:
      'Вы получаете готовую подарочную композицию, которая производит яркое впечатление и запоминается надолго.'
  },

  {
    id: 6,
    title: 'Букет для любимой',
    subtitle: 'Романтика • Нежность • Особый подарок',
    price: '2800 ₽',
    image: love1,

    slides: [
      {
        image: love1,
        text: 'Романтический букет'
      },
      {
        image: love2,
        text: 'Нежные оттенки и свежие цветы'
      },
      {
        image: love3,
        text: 'Идеально для признания в чувствах'
      }
    ],

    abouttitle: 'Описание букета',
    abouttext:
      'Букет для любимой создан для особенных моментов: признания в любви, годовщины или просто приятного сюрприза без повода.',

    stepstitle: 'Как оформляется заказ?',
    steps: [
      'Выбираете букет и оформление.',
      'Добавляете открытку с пожеланием.',
      'Подтверждаете дату доставки.',
      'Мы доставляем букет точно в срок.'
    ],

    resulttitle: 'Доставка и результат',
    resulttext:
      'Красивый романтический букет будет доставлен вовремя и создаст незабываемые эмоции.'
  }
])

const newgoodid = ref(7)

function addgood(newgood) {
  goodslist.value.push({
    ...newgood,
    id: newgoodid.value
  })
  newgoodid.value++
}

function findgood(id) {
  return goodslist.value.find(item => item.id === Number(id))
}

function updategood(id, updateddata) {
  const good = goodslist.value.find(item => item.id === Number(id))

  if (good) {
    good.title = updateddata.title
    good.subtitle = updateddata.subtitle
    good.price = updateddata.price
    good.image = updateddata.image
    good.slides = updateddata.slides
    good.abouttitle = updateddata.abouttitle
    good.abouttext = updateddata.abouttext
    good.stepstitle = updateddata.stepstitle
    good.steps = updateddata.steps
    good.resulttitle = updateddata.resulttitle
    good.resulttext = updateddata.resulttext
  }
}

function deletegood(id) {
  goodslist.value = goodslist.value.filter(item => item.id !== Number(id))
}

export default function usegoods() {
  return {
    goodslist,
    addgood,
    findgood,
    updategood,
    deletegood
  }
}