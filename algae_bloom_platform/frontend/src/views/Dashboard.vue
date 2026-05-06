<template>
  <div class="page-grid">
    <section class="section-card span-12">
      <div class="section-title">
        <div>
          <h2>{{ overview.systemName }} —— {{ overview.subtitle }}</h2>
          <p class="muted">{{ overview.studyArea }}｜{{ overview.dataSource }}｜分析日期：{{ overview.analysisDate }}</p>
        </div>
        <el-tag type="primary" effect="plain">空间监测 + 时间预警</el-tag>
      </div>
    </section>

    <div v-for="card in overview.overviewCards" :key="card.label" class="metric-card span-3">
      <span class="metric-label">{{ card.label }}</span>
      <strong class="metric-value">{{ card.value }}</strong>
      <span class="muted">{{ card.description }}</span>
    </div>

    <section class="section-card span-8 map-card">
      <div class="section-title">
        <h2>Menindee 湖群风险区域地图</h2>
        <span class="muted">更新时间：{{ mapData.updateTime }}</span>
      </div>
      <div class="map-box">
        <img class="map-image" :src="mapData.mapImage" alt="Menindee 湖群风险区域地图" />
        <button
          v-for="area in mapData.riskAreas"
          :key="area.name"
          class="risk-point"
          :class="riskPointClass(area.level)"
          :style="{ left: `${area.x}%`, top: `${area.y}%` }"
          :title="`${area.name}：${area.level}`"
        />
      </div>
    </section>

    <section class="section-card span-4 dashboard-risk-card">
      <div class="section-title"><h2>风险区域列表</h2></div>
      <div class="risk-list dashboard-risk-list">
        <div v-for="area in mapData.riskAreas" :key="area.name" class="risk-row">
          <div>
            <strong>{{ area.name }}</strong>
            <p class="muted">{{ area.reason }}</p>
          </div>
          <el-tag :type="riskTagType(area.level)">{{ area.level }}</el-tag>
        </div>
      </div>
    </section>

    <section class="section-card span-6">
      <div class="section-title"><h2>空间监测与时间预警双线流程</h2></div>
      <div class="flow-list">
        <div v-for="(step, index) in overview.systemFlow" :key="step" class="flow-step">
          <span class="step-index">{{ index + 1 }}</span>
          <span>{{ step }}</span>
        </div>
      </div>
    </section>

    <section class="section-card span-6">
      <div class="section-title"><h2>系统主要输出结果</h2></div>
      <el-table :data="overview.outputs" border>
        <el-table-column prop="name" label="输出结果" width="180" />
        <el-table-column prop="value" label="内容说明" />
      </el-table>
    </section>
  </div>
</template>

<script setup>
import overview from '../data/overview.json'
import mapData from '../data/risk_map.json'

const riskTagType = (risk) => {
  if (risk === '高风险') return 'danger'
  if (risk === '中风险') return 'warning'
  return 'success'
}

const riskPointClass = (risk) => {
  if (risk === '高风险') return 'risk-high'
  if (risk === '中风险') return 'risk-middle'
  return 'risk-low'
}
</script>
