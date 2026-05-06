<template>
  <div class="page-grid">
    <div class="metric-card span-3">
      <span class="metric-label">高风险区域数量</span>
      <strong class="metric-value">{{ data.summary.high }}</strong>
      <span class="muted">优先巡查</span>
    </div>
    <div class="metric-card span-3">
      <span class="metric-label">中风险区域数量</span>
      <strong class="metric-value">{{ data.summary.middle }}</strong>
      <span class="muted">持续复核</span>
    </div>
    <div class="metric-card span-3">
      <span class="metric-label">低风险区域数量</span>
      <strong class="metric-value">{{ data.summary.low }}</strong>
      <span class="muted">例行监测</span>
    </div>
    <div class="metric-card span-3">
      <span class="metric-label">风险区域总数</span>
      <strong class="metric-value">{{ data.summary.high + data.summary.middle + data.summary.low }}</strong>
      <span class="muted">分级管理</span>
    </div>

    <section class="section-card span-12">
      <div class="section-title"><h2>综合研判</h2></div>
      <p>{{ data.summary.judgement }}</p>
    </section>

    <section class="section-card span-12">
      <div class="section-title"><h2>重点区域预警清单</h2></div>
      <el-table :data="data.warnings" border>
        <el-table-column prop="area" label="风险区域" width="220" />
        <el-table-column prop="riskLevel" label="风险等级" width="120">
          <template #default="{ row }">
            <el-tag :type="riskTagType(row.riskLevel)">{{ row.riskLevel }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="reason" label="主要原因" />
        <el-table-column prop="suggestion" label="建议措施" />
      </el-table>
    </section>

    <section class="section-card span-6">
      <div class="section-title"><h2>处置建议生成逻辑</h2></div>
      <div class="flow-list">
        <div v-for="(item, index) in data.logic" :key="item" class="flow-step">
          <span class="step-index">{{ index + 1 }}</span>
          <span>{{ item }}</span>
        </div>
      </div>
    </section>

    <section class="section-card span-6">
      <div class="section-title"><h2>系统输出说明</h2></div>
      <p class="muted">系统输出以风险区域、风险等级、主要原因和建议措施为核心，辅助湖泊管理部门开展巡查布点、水质复核和短期响应安排。</p>
      <div class="tag-line">
        <el-tag type="danger">高风险：现场巡查</el-tag>
        <el-tag type="warning">中风险：持续复核</el-tag>
        <el-tag type="success">低风险：例行监测</el-tag>
      </div>
    </section>
  </div>
</template>

<script setup>
import data from '../data/warning_disposal.json'

const riskTagType = (risk) => {
  if (risk === '高风险') return 'danger'
  if (risk === '中风险') return 'warning'
  return 'success'
}
</script>
