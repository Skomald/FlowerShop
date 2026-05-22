import { ref } from 'vue'

const cartlist = ref(
  localStorage.getItem('cart')
    ? JSON.parse(localStorage.getItem('cart'))
    : []
)

function addtocart(good) {
  const found = cartlist.value.find(item => item.id === good.id)

  if (!found) {
    cartlist.value.push(good)
    localStorage.setItem('cart', JSON.stringify(cartlist.value))
  }
}

function removefromcart(id) {
  cartlist.value = cartlist.value.filter(item => item.id !== Number(id))
}

function clearcart() {
  cartlist.value = []
}

export default function usecart() {
  return {
    cartlist,
    addtocart,
    removefromcart,
    clearcart
  }
}