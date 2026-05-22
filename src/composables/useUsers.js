import { ref } from "vue";

const userList = ref([
  {
    id: 1,
    name: 'Админ',
    login: 'admin',
    password: '123456',
    email: 'admin@mail.ru',
    role: 'admin'
  }
])
const newUserId = ref(2)
const curUserId = ref(
  localStorage.getItem('userId')
    ? Number(localStorage.getItem('userId'))
    : null
)


function addUser(newuser) {
  userList.value.push({ ...newuser, id: newUserId.value })
  newUserId.value++
}

function findUser(userId) {
  return userList.value.find((user) => userId === user.id)
}

function login(login, password) {
  const loginresult = userList.value.find((user) => login === user.login && password === user.password)
  if (loginresult) {
    curUserId.value = loginresult.id
    localStorage.setItem('userId', loginresult.id)
    return true
  } else {
    return false
  }

}

function logout() {
  curUserId.value = null
  localStorage.removeItem('userId')
}


export default function useUsers() {
  return { curUserId, userList, addUser, logout, findUser, login }
}