<template>
  <main class="entry-page login-page">
    <section class="login-hero">
      <div class="entry-brand">
        <div class="entry-mark">浑</div>
        <div>
          <h1>浑湖智瞰</h1>
          <p>水藻水华智能分析系统</p>
        </div>
      </div>
      <div class="hero-copy">
        <h2>空间监测与时间预警双线协同</h2>
        <p>面向湖泊水藻水华识别、可信评测、风险预测和处置建议的综合分析入口。</p>
      </div>
    </section>

    <section class="login-card">
      <h2>用户登录</h2>
      <p class="muted">请输入账号和密码进入系统</p>
      <el-form :model="form" label-position="top" @submit.prevent>
        <el-form-item label="账号">
          <el-input v-model="form.username" size="large" placeholder="请输入账号" @keyup.enter="login" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" size="large" type="password" show-password placeholder="请输入密码" @keyup.enter="login" />
        </el-form-item>
        <el-alert v-if="errorText" :title="errorText" type="error" show-icon :closable="false" />
        <el-button class="login-button" size="large" type="primary" @click="login">登录</el-button>
      </el-form>
    </section>
  </main>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const errorText = ref('')

const form = reactive({
  username: '',
  password: ''
})

const login = () => {
  if (form.username === 'admin' && form.password === '123456') {
    localStorage.setItem('isLoggedIn', 'true')
    localStorage.removeItem('selectedLake')
    router.push('/lake-select')
    return
  }

  errorText.value = '账号或密码不正确，请重新输入'
}
</script>
