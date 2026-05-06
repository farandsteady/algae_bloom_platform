<template>
  <main class="entry-page lake-page">
    <header class="lake-header">
      <div class="entry-brand compact">
        <div class="entry-mark">浑</div>
        <div>
          <h1>浑湖智瞰</h1>
          <p>水藻水华智能分析系统</p>
        </div>
      </div>
      <div class="lake-user">
        <span>当前用户：admin</span>
        <el-button plain type="danger" @click="logout">退出登录</el-button>
      </div>
    </header>

    <section class="lake-intro">
      <h2>请选择研究湖群</h2>
    </section>

    <section class="lake-grid">
      <button
        v-for="lake in lakes"
        :key="lake.id"
        class="lake-card"
        :class="{ available: lake.available }"
        @click="selectLake(lake)"
      >
        <div class="lake-card-head">
          <h3>{{ lake.name }}</h3>
          <el-tag :type="lake.available ? 'success' : 'info'" effect="plain">{{ lake.available ? '已接入' : '未接入' }}</el-tag>
        </div>
        <p>{{ lake.description }}</p>
      </button>
    </section>
  </main>
</template>

<script setup>
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'

const router = useRouter()

const lakes = [
  { id: 'menindee', name: 'Menindee 湖群', available: true, description: '已接入空间识别与风险预警数据，可进入系统查看分析结果。' },
  { id: 'taihu', name: '太湖', available: false, description: '暂未接入研究数据。' },
  { id: 'chaohu', name: '巢湖', available: false, description: '暂未接入研究数据。' },
  { id: 'poyang', name: '鄱阳湖', available: false, description: '暂未接入研究数据。' },
  { id: 'dianchi', name: '滇池', available: false, description: '暂未接入研究数据。' }
]

const selectLake = (lake) => {
  if (!lake.available) {
    ElMessage.warning('该湖群暂未接入研究数据')
    return
  }

  localStorage.setItem('selectedLake', lake.id)
  router.push('/dashboard')
}

const logout = () => {
  localStorage.removeItem('isLoggedIn')
  localStorage.removeItem('selectedLake')
  router.push('/login')
}
</script>
