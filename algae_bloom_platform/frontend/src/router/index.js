import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import LakeSelect from '../views/LakeSelect.vue'
import Dashboard from '../views/Dashboard.vue'
import DataProcess from '../views/DataProcess.vue'
import ImageDetect from '../views/ImageDetect.vue'
import ModelEvaluation from '../views/ModelEvaluation.vue'
import TrendPrediction from '../views/TrendPrediction.vue'
import WarningDisposal from '../views/WarningDisposal.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'Login', component: Login, meta: { public: true, fullScreen: true, title: '用户登录' } },
  { path: '/lake-select', name: 'LakeSelect', component: LakeSelect, meta: { fullScreen: true, title: '湖群选择' } },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard, meta: { title: '系统总览', requiresLake: true } },
  { path: '/data-process', name: 'DataProcess', component: DataProcess, meta: { title: '遥感数据处理', requiresLake: true } },
  { path: '/image-detect', name: 'ImageDetect', component: ImageDetect, meta: { title: '水华空间识别', requiresLake: true } },
  { path: '/model-evaluation', name: 'ModelEvaluation', component: ModelEvaluation, meta: { title: '模型可信评测', requiresLake: true } },
  { path: '/trend-prediction', name: 'TrendPrediction', component: TrendPrediction, meta: { title: '风险时序预测', requiresLake: true } },
  { path: '/warning-disposal', name: 'WarningDisposal', component: WarningDisposal, meta: { title: '预警处置建议', requiresLake: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
  const selectedLake = localStorage.getItem('selectedLake')

  if (to.name === 'Login' && isLoggedIn) {
    return selectedLake === 'menindee' ? '/dashboard' : '/lake-select'
  }

  if (!to.meta.public && !isLoggedIn) {
    return '/login'
  }

  if (to.meta.requiresLake && selectedLake !== 'menindee') {
    return '/lake-select'
  }

  return true
})

export default router
