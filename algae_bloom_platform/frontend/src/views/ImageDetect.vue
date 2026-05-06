<template>
  <div class="page-grid">
    <section class="section-card span-12">
      <div class="section-title">
        <h2>图像切片识别</h2>
      </div>
      <div class="upload-panel">
        <div>
          <el-upload drag action="#" :auto-upload="false" :show-file-list="false" accept="image/*" :on-change="handleUpload">
            <el-icon class="el-icon--upload"><UploadFilled /></el-icon>
            <div class="el-upload__text">上传原始图像切片</div>
          </el-upload>
          <div class="preview-box" style="margin-top: 16px">
            <img v-if="previewUrl" :src="previewUrl" alt="上传原始图像切片" />
            <span v-else class="muted">上传后显示原始切片预览</span>
          </div>
        </div>
        <div>
          <div class="preview-box">
            <div v-if="isRecognizing" class="recognizing">
              <span class="recognizing-dot"></span>
              <span>正在识别中</span>
            </div>
            <img v-else-if="matchedSlice" :src="matchedSlice.resultImage" alt="模型标记结果" />
            <el-empty v-else :description="emptyText" />
          </div>
          <div v-if="matchedSlice && !isRecognizing" class="section-card" style="margin-top: 16px; box-shadow: none">
            <div class="section-title">
              <h2>{{ matchedSlice.displayName }}</h2>
              <el-tag :type="riskTagType(matchedSlice.riskLevel)">{{ matchedSlice.riskLevel }}</el-tag>
            </div>
            <el-descriptions :column="2" border>
              <el-descriptions-item label="日期">{{ matchedSlice.date }}</el-descriptions-item>
              <el-descriptions-item label="区域">{{ matchedSlice.area }}</el-descriptions-item>
              <el-descriptions-item label="疑似水华占比">{{ matchedSlice.bloomRatio }}%</el-descriptions-item>
              <el-descriptions-item label="忽略区域占比">{{ matchedSlice.ignoreRatio }}%</el-descriptions-item>
            </el-descriptions>
            <p class="muted">{{ matchedSlice.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-card span-6">
      <div class="section-title"><h2>模型分析流程</h2></div>
      <div class="flow-list">
        <div v-for="(step, index) in steps" :key="step" class="flow-step">
          <span class="step-index">{{ index + 1 }}</span>
          <span>{{ step }}</span>
        </div>
      </div>
    </section>

    <section class="section-card span-6">
      <div class="section-title"><h2>模型输入特征和结果说明</h2></div>
      <el-table :data="featureRows" border>
        <el-table-column prop="name" label="项目" width="160" />
        <el-table-column prop="value" label="说明" />
      </el-table>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { UploadFilled } from '@element-plus/icons-vue'
import sliceData from '../data/slice_results.json'

const previewUrl = ref('')
const matchedSlice = ref(null)
const isRecognizing = ref(false)
const emptyText = ref('')
let recognitionTimer

const steps = [
  'Sentinel-2 遥感影像完成去云与有效像元筛选',
  '提取多波段反射率、NDCI、FAI、CI、FLH 等水华相关指数',
  '结合 waterMask、coreWaterMask、validMask 构建有效水体输入特征',
  '将目标湖区影像切分为 Patch 样本并生成三类伪标签',
  '将 Patch 输入 Attention U-Net，输出像元级水华概率图',
  '根据概率图生成模型标记结果，统计疑似水华占比、忽略区域占比和风险等级'
]

const featureRows = [
  { name: '输入内容', value: '多波段影像、藻华指数、水体质量掩膜和 Patch 元数据。' },
  { name: '识别模型', value: 'Attention U-Net 输出像元级水华概率图与二值标记结果。' },
  { name: '标签含义', value: '红色为高置信度疑似水华，灰色为非水华，黑色为忽略区。' }
]

const handleUpload = (uploadFile) => {
  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value)
  window.clearTimeout(recognitionTimer)
  previewUrl.value = URL.createObjectURL(uploadFile.raw)
  matchedSlice.value = null
  isRecognizing.value = true
  emptyText.value = ''

  const baseName = uploadFile.name.replace(/\.[^.]+$/, '')
  recognitionTimer = window.setTimeout(() => {
    matchedSlice.value = sliceData.slices.find((item) => item.name === baseName) || null
    isRecognizing.value = false
    emptyText.value = matchedSlice.value ? '' : '未查询到对应模型标记结果'
  }, 900)
}

const riskTagType = (risk) => {
  if (risk === '高风险') return 'danger'
  if (risk === '中风险') return 'warning'
  return 'success'
}
</script>
