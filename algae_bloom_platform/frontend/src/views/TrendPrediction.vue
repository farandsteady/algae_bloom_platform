<template>
  <div class="page-grid">
    <section class="section-card span-12">
      <div class="section-title">
        <div>
          <h2>站点风险预测结果</h2>
          <p class="muted">{{ data.modelGroup }}｜{{ data.target }}</p>
        </div>
        <el-select v-model="selectedId" style="width: 280px">
          <el-option v-for="station in data.stations" :key="station.stationId" :label="station.stationName" :value="station.stationId" />
        </el-select>
      </div>
    </section>

    <div class="metric-card span-3">
      <span class="metric-label">当前风险</span>
      <strong class="metric-value">{{ selectedStation.currentRisk }}</strong>
      <span class="muted">{{ selectedStation.stationId }}</span>
    </div>
    <div class="metric-card span-3">
      <span class="metric-label">未来 7 天风险</span>
      <strong class="metric-value">{{ selectedStation.risk7d }}</strong>
      <span class="muted">{{ selectedStation.trend }}</span>
    </div>
    <div class="metric-card span-3">
      <span class="metric-label">未来 14 天风险</span>
      <strong class="metric-value">{{ selectedStation.risk14d }}</strong>
      <span class="muted">短期趋势研判</span>
    </div>
    <div class="metric-card span-3">
      <span class="metric-label">关键水质指标</span>
      <strong class="metric-value">{{ selectedStation.chlA }}</strong>
      <span class="muted">Chl-a；藻蓝蛋白 {{ selectedStation.phycocyanin }}</span>
    </div>

    <section class="section-card span-8">
      <div class="section-title"><h2>风险评分变化趋势图</h2></div>
      <div ref="chartEl" class="chart"></div>
    </section>

    <section class="section-card span-4">
      <div class="section-title"><h2>站点监测信息</h2></div>
      <el-descriptions :column="1" border>
        <el-descriptions-item label="站点编号">{{ selectedStation.stationId }}</el-descriptions-item>
        <el-descriptions-item label="站点名称">{{ selectedStation.stationName }}</el-descriptions-item>
        <el-descriptions-item label="当前风险">{{ selectedStation.currentRisk }}</el-descriptions-item>
        <el-descriptions-item label="未来 7 天">{{ selectedStation.risk7d }}</el-descriptions-item>
        <el-descriptions-item label="未来 14 天">{{ selectedStation.risk14d }}</el-descriptions-item>
      </el-descriptions>
      <p class="muted">{{ selectedStation.mainReason }}</p>
    </section>

    <section class="section-card span-12">
      <div class="section-title"><h2>站点风险预测结果表</h2></div>
      <el-table :data="data.stations" border>
        <el-table-column prop="stationName" label="站点名称" />
        <el-table-column prop="currentRisk" label="当前风险" />
        <el-table-column prop="risk7d" label="未来 7 天风险" />
        <el-table-column prop="risk14d" label="未来 14 天风险" />
        <el-table-column prop="trend" label="趋势" />
        <el-table-column prop="mainReason" label="主要风险原因" />
      </el-table>
    </section>

    <section class="section-card span-12">
      <div class="section-title"><h2>时间预警建模流程</h2></div>
      <div class="flow-list">
        <div v-for="(step, index) in modelSteps" :key="step" class="flow-step">
          <span class="step-index">{{ index + 1 }}</span>
          <span>{{ step }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import * as echarts from 'echarts'
import data from '../data/trend_prediction.json'

const selectedId = ref(data.stations[0].stationId)
const chartEl = ref(null)
let chart

const selectedStation = computed(() => data.stations.find((station) => station.stationId === selectedId.value) || data.stations[0])

const modelSteps = [
  '站点实测水质数据清洗与标准化',
  '遥感影像与实测站点时空匹配',
  '构建滞后特征、滚动统计特征和变化率特征',
  '训练 RF、XGBoost、LightGBM 风险预测模型',
  '输出当前风险、未来 7 天风险和未来 14 天风险',
  '生成重点风险原因和处置建议'
]

const renderChart = () => {
  if (!chartEl.value) return
  if (!chart) chart = echarts.init(chartEl.value)
  const station = selectedStation.value
  chart.setOption({
    tooltip: { trigger: 'axis' },
    grid: { left: 42, right: 20, top: 28, bottom: 34 },
    xAxis: { type: 'category', data: station.series.map((item) => item.date), boundaryGap: false },
    yAxis: { type: 'value', min: 0, max: 100, name: '风险评分' },
    series: [
      {
        name: station.stationName,
        type: 'line',
        smooth: true,
        data: station.series.map((item) => item.score),
        symbolSize: 8,
        lineStyle: { width: 3, color: '#0891b2' },
        itemStyle: { color: '#0891b2' },
        areaStyle: { color: 'rgba(8, 145, 178, 0.14)' }
      }
    ]
  })
}

onMounted(() => {
  nextTick(renderChart)
  window.addEventListener('resize', () => chart?.resize())
})

watch(selectedId, () => nextTick(renderChart))
</script>
