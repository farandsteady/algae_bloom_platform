<template>
  <div class="page-grid">
    <section class="section-card span-5">
      <div class="section-title"><h2>遥感数据处理流程</h2></div>
      <div class="flow-list">
        <div v-for="(step, index) in data.processSteps" :key="step" class="flow-step">
          <span class="step-index">{{ index + 1 }}</span>
          <span>{{ step }}</span>
        </div>
      </div>
    </section>

    <section class="section-card span-7">
      <div class="section-title">
        <h2>当前处理案例</h2>
        <el-tag :type="riskTagType(currentCase.riskLevel)">{{ currentCase.riskLevel }}</el-tag>
      </div>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="日期">{{ currentCase.date }}</el-descriptions-item>
        <el-descriptions-item label="区域">{{ currentCase.area }}</el-descriptions-item>
        <el-descriptions-item label="云量">{{ currentCase.cloudCover }}</el-descriptions-item>
        <el-descriptions-item label="影像质量">{{ currentCase.imageQuality }}</el-descriptions-item>
        <el-descriptions-item label="疑似水华面积">{{ currentCase.bloomArea }}</el-descriptions-item>
        <el-descriptions-item label="风险等级">{{ currentCase.riskLevel }}</el-descriptions-item>
      </el-descriptions>
      <p class="muted">{{ currentCase.description }}</p>
    </section>

    <section class="section-card span-12">
      <div class="section-title"><h2>遥感影像与标签结果</h2></div>
      <div class="image-grid">
        <div class="image-card">
          <h3>原始遥感影像</h3>
          <img :src="currentCase.remoteImage" alt="原始遥感影像" />
        </div>
        <div class="image-card">
          <h3>NDCI 指数图</h3>
          <img :src="currentCase.ndciImage" alt="NDCI 指数图" />
        </div>
        <div class="image-card">
          <h3>三类标签图</h3>
          <img :src="currentCase.pseudoLabel" alt="三类标签图" />
        </div>
      </div>
    </section>

    <section class="section-card span-7">
      <div class="section-title"><h2>输入特征体系</h2></div>
      <el-table :data="data.featureGroups" border>
        <el-table-column prop="name" label="特征组" width="210" />
        <el-table-column label="特征项">
          <template #default="{ row }">
            <div class="tag-line">
              <el-tag v-for="item in row.items" :key="item" effect="plain">{{ item }}</el-tag>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </section>

    <section class="section-card span-5">
      <div class="section-title"><h2>三类标签定义</h2></div>
      <div class="risk-list">
        <div v-for="rule in data.labelRules" :key="rule.label" :class="['label-rule-card', labelRuleClass(rule.label)]">
          <strong>{{ rule.label }}：{{ rule.color }}</strong>
          <p>{{ rule.description }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import data from '../data/image_cases.json'

const currentCase = data.cases[0]

const riskTagType = (risk) => {
  if (risk === '高风险') return 'danger'
  if (risk === '中风险') return 'warning'
  return 'success'
}

const labelRuleClass = (label) => {
  if (label === '正样本') return 'label-rule-positive'
  if (label === '负样本') return 'label-rule-negative'
  return 'label-rule-ignore'
}
</script>
