<template>
  <div class="page-grid">
    <section class="section-card span-12">
      <div class="section-title">
        <div>
          <h2>{{ metrics.modelName }} 模型可信评测</h2>
          <p class="muted">{{ metrics.testSet }}｜{{ metrics.testPatchCount }} 个 Patch｜{{ metrics.testDateCount }} 个影像日期</p>
        </div>
        <el-tag type="primary" effect="plain">人工黄金标准测试集</el-tag>
      </div>
    </section>

    <div v-for="metric in metrics.mainMetrics" :key="metric.name" class="metric-card span-3">
      <span class="metric-label">{{ metric.name }}</span>
      <strong class="metric-value">{{ metric.value }}</strong>
      <span class="muted">独立测试指标</span>
    </div>

    <section class="section-card span-12">
      <div class="section-title"><h2>人工黄金标准测试集结果对比</h2></div>
      <div class="image-grid">
        <div v-for="item in metrics.evaluationImages" :key="item.title" class="compare-card">
          <h3>{{ item.title }}</h3>
          <img :src="item.url" :alt="item.title" />
        </div>
      </div>
    </section>

    <section class="section-card span-6">
      <div class="section-title"><h2>标签策略对比</h2></div>
      <el-table :data="metrics.comparison" border>
        <el-table-column prop="strategy" label="标签策略" />
        <el-table-column prop="precision" label="Precision" />
        <el-table-column prop="recall" label="Recall" />
        <el-table-column prop="f1" label="F1" />
        <el-table-column prop="iou" label="IoU" />
      </el-table>
    </section>

    <section class="section-card span-6">
      <div class="section-title"><h2>输入特征消融实验</h2></div>
      <el-table :data="metrics.ablation" border>
        <el-table-column prop="feature" label="特征组合" />
        <el-table-column prop="f1" label="F1" />
        <el-table-column prop="iou" label="IoU" />
      </el-table>
    </section>

    <section class="section-card span-12">
      <div class="section-title"><h2>评测说明</h2></div>
      <div class="flow-list">
        <div v-for="(note, index) in metrics.notes" :key="note" class="flow-step">
          <span class="step-index">{{ index + 1 }}</span>
          <span>{{ note }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import metrics from '../data/model_metrics.json'
</script>
