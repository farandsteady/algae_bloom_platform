<template>
  <router-view v-if="$route.meta.fullScreen" />

  <el-container v-else class="app-shell">
    <el-aside width="248px" class="side-nav">
      <div class="brand">
        <div class="brand-mark">浑</div>
        <div>
          <strong>浑湖智瞰</strong>
          <span>水华智能分析系统</span>
        </div>
      </div>
      <el-menu :default-active="$route.path" router class="menu" background-color="#0f1f35" text-color="#c8d7ea" active-text-color="#67e8f9">
        <el-menu-item index="/dashboard"><el-icon><DataBoard /></el-icon><span>系统总览</span></el-menu-item>
        <el-menu-item index="/data-process"><el-icon><Operation /></el-icon><span>遥感数据处理</span></el-menu-item>
        <el-menu-item index="/image-detect"><el-icon><Aim /></el-icon><span>水华空间识别</span></el-menu-item>
        <el-menu-item index="/model-evaluation"><el-icon><TrendCharts /></el-icon><span>模型可信评测</span></el-menu-item>
        <el-menu-item index="/trend-prediction"><el-icon><DataLine /></el-icon><span>风险时序预测</span></el-menu-item>
        <el-menu-item index="/warning-disposal"><el-icon><Warning /></el-icon><span>预警处置建议</span></el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="top-bar">
        <div>
          <h1>{{ $route.meta.title }}</h1>
          <p>Sentinel-2 遥感空间识别与站点风险预警双线协同</p>
        </div>
        <div class="top-actions">
          <el-tag effect="plain" type="success">Menindee 湖群</el-tag>
          <el-button text @click="backToLakeSelect">切换湖群</el-button>
          <el-button text type="danger" @click="logout">退出登录</el-button>
        </div>
      </el-header>
      <el-main class="main-panel">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { Aim, DataBoard, DataLine, Operation, TrendCharts, Warning } from '@element-plus/icons-vue'

const router = useRouter()

const backToLakeSelect = () => {
  localStorage.removeItem('selectedLake')
  router.push('/lake-select')
}

const logout = () => {
  localStorage.removeItem('isLoggedIn')
  localStorage.removeItem('selectedLake')
  router.push('/login')
}
</script>
