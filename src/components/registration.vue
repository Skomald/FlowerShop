<script setup>
import { reactive } from 'vue'
import useUsers from '../composables/useUsers'
import { useRouter } from 'vue-router'

const user = useUsers()
const router = useRouter()

const inputs = reactive({
  login: '',
  password: '',
  email: ''
})

const errors = reactive({
  login: '',
  password: '',
  email: ''
})

function registr() {
  let flag = true

  errors.login = ''
  errors.password = ''
  errors.email = ''

  if (inputs.login.trim()) {
    errors.login = ''
  } else {
    flag = false
    errors.login = 'Введите логин'
  }

  if (!inputs.password.trim()) {
    flag = false
    errors.password = 'Введите пароль'
  } else if (!/^\d{6,}$/.test(inputs.password)) {
    flag = false
    errors.password = 'Пароль должен содержать минимум 6 цифр'
  } else {
    errors.password = ''
  }

  if (inputs.email.trim()) {
    errors.email = ''
  } else {
    flag = false
    errors.email = 'Введите почту'
  }

  if (flag) {
    user.addUser({
      name: inputs.login,
      login: inputs.login,
      password: inputs.password,
      email: inputs.email
    })

    router.push('/login')
  }
}
</script>

<template>
  <div class="register-page">
    <div class="register-card">
      <h2 class="title">Регистрация</h2>
      <p class="subtitle">Создайте аккаунт для входа в систему</p>

      <div class="form-group">
        <label>Логин</label>
        <input v-model="inputs.login" type="text" placeholder="Введите логин">
        <div class="error">{{ errors.login }}</div>
      </div>

      <div class="form-group">
        <label>Пароль</label>
        <input v-model="inputs.password" type="password" placeholder="Введите пароль">
        <div class="error">{{ errors.password }}</div>
      </div>

      <div class="form-group">
        <label>Почта</label>
        <input v-model="inputs.email" type="email" placeholder="Введите почту">
        <div class="error">{{ errors.email }}</div>
      </div>

      <button class="register-btn" @click="registr">Зарегистрироваться</button>
    </div>
  </div>
</template>

<style scoped>
.register-page {
  min-height: calc(100vh - 80px);
  display: flex;
  justify-content: center;
  align-items: center;
  background: #fff8fb;
  padding: 20px;
}

.register-card {
  width: 100%;
  max-width: 380px;
  background: white;
  border-radius: 20px;
  padding: 28px 24px;
  box-shadow: 0 10px 25px rgba(214, 51, 108, 0.10);
  border: 1px solid #ffe3ec;
}

.title {
  margin: 0;
  text-align: center;
  font-size: 26px;
  font-weight: 800;
  color: #d6336c;
}

.subtitle {
  margin: 10px 0 22px;
  text-align: center;
  color: #666;
  font-size: 14px;
  line-height: 1.4;
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 16px;
}

.form-group label {
  margin-bottom: 6px;
  font-size: 14px;
  font-weight: 700;
  color: #444;
}

.form-group input {
  padding: 11px 12px;
  border: 1px solid #ffd6e7;
  border-radius: 12px;
  font-size: 14px;
  outline: none;
  transition: 0.25s;
  background: white;
  color: #111;
}

.form-group input:focus {
  border-color: #d6336c;
  box-shadow: 0 0 0 4px rgba(214, 51, 108, 0.08);
}

.error {
  min-height: 18px;
  margin-top: 5px;
  font-size: 12px;
  color: #c62828;
}

.register-btn {
  width: 100%;
  margin-top: 8px;
  padding: 12px;
  border: none;
  border-radius: 12px;
  background: #d6336c;
  color: white;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.25s;
}

.register-btn:hover {
  background: #b02557;
  transform: translateY(-1px);
}

@media (max-width: 480px) {
  .register-card {
    max-width: 320px;
    padding: 22px 16px;
  }

  .title {
    font-size: 22px;
  }
}
</style>