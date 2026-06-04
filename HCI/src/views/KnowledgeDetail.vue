<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { knowledgeDetails } from '../mock/knowledge.js'

const route = useRoute()
const router = useRouter()
const pointName = computed(() => route.params.id || '监督学习')
const detail = computed(() => knowledgeDetails[pointName.value] || knowledgeDetails['监督学习'])
const collected = ref(false)
const canvasRef = ref(null)

onMounted(() => drawDetailGraph())
watch(pointName, () => drawDetailGraph())

const drawDetailGraph = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  const w = canvas.width = canvas.offsetWidth * 2
  const h = canvas.height = canvas.offsetHeight * 2
  ctx.scale(2, 2)
  const dw = canvas.offsetWidth
  const dh = canvas.offsetHeight
  ctx.clearRect(0, 0, dw, dh)

  const d = detail.value
  if (!d.children || d.children.length === 0) return

  const cx = dw / 2
  const cy = dh / 2

  // Pass 1: Draw all edges (lines behind everything)
  ctx.strokeStyle = '#DCDFE6'
  ctx.lineWidth = 1.5
  d.children.forEach(child => {
    const x = child.x * (dw - 100) / 800 + 50
    const y = child.y * (dh - 100) / 500 + 50
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.lineTo(x, y)
    ctx.stroke()
  })

  // Pass 2: Draw all child nodes
  d.children.forEach(child => {
    const x = child.x * (dw - 100) / 800 + 50
    const y = child.y * (dh - 100) / 500 + 50
    ctx.beginPath()
    ctx.arc(x, y, 32, 0, Math.PI * 2)
    ctx.fillStyle = '#ECF5FF'
    ctx.fill()
    ctx.strokeStyle = '#409EFF'
    ctx.lineWidth = 1.5
    ctx.stroke()
    ctx.fillStyle = '#303133'
    ctx.font = '12px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(child.label, x, y)
  })

  // Pass 3: Draw center node on top
  ctx.beginPath()
  ctx.arc(cx, cy, 45, 0, Math.PI * 2)
  ctx.fillStyle = '#409EFF'
  ctx.fill()
  ctx.strokeStyle = '#3A8EE6'
  ctx.lineWidth = 2
  ctx.stroke()
  ctx.fillStyle = '#fff'
  ctx.font = 'bold 15px sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(d.title, cx, cy)
}

const handleCanvasClick = (e) => {
  const canvas = canvasRef.value
  const rect = canvas.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  const dw = canvas.offsetWidth
  const dh = canvas.offsetHeight
  const d = detail.value

  for (const child of (d.children || [])) {
    const cx = child.x * (dw - 100) / 800 + 50
    const cy = child.y * (dh - 100) / 500 + 50
    if (Math.hypot(x - cx, y - cy) < 32) {
      router.push(`/knowledge/${child.label}`)
      return
    }
  }
}
</script>

<template>
  <div class="kd-page">
    <el-breadcrumb separator="/">
      <el-breadcrumb-item @click="router.push('/knowledge')" style="cursor:pointer">知识图谱</el-breadcrumb-item>
      <el-breadcrumb-item>机器学习</el-breadcrumb-item>
      <el-breadcrumb-item>{{ detail.title }}</el-breadcrumb-item>
    </el-breadcrumb>

    <div class="kd-body">
      <div class="kd-graph">
        <div class="card">
          <h3>知识关系图</h3>
          <canvas
            ref="canvasRef"
            class="detail-canvas"
            @click="handleCanvasClick"
          />
        </div>
      </div>
      <div class="kd-info">
        <div class="card">
          <div class="info-header">
            <h2>{{ detail.title }}</h2>
            <el-button :type="collected ? 'warning' : 'default'" :icon="collected ? 'StarFilled' : 'Star'" circle @click="collected = !collected" />
          </div>
          <p class="desc">{{ detail.description }}</p>

          <div class="section">
            <h4>核心概念</h4>
            <div class="tags">
              <el-tag v-for="c in detail.coreConcepts" :key="c" type="primary" effect="plain">{{ c }}</el-tag>
            </div>
          </div>

          <div class="section">
            <h4>关联资源</h4>
            <div v-for="r in detail.relatedResources" :key="r.name" class="resource-item">
              <el-icon :size="18" color="#409EFF"><component :is="r.type === 'video' ? 'VideoPlay' : 'Document'" /></el-icon>
              <span>{{ r.name }}</span>
              <el-button size="small" text type="primary">{{ r.type === 'video' ? '播放' : '查看' }}</el-button>
            </div>
          </div>

          <el-button type="primary" style="width:100%;margin-top:16px" @click="router.push('/quiz-dashboard/1')">开始练习</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.kd-page { display: flex; flex-direction: column; gap: 20px; }

.kd-body { display: grid; grid-template-columns: 1fr 360px; gap: 20px; }

.card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.card h3 { font-size: 16px; color: #303133; margin-bottom: 16px; }

.detail-canvas {
  width: 100%;
  height: 400px;
  border-radius: 8px;
  background: #FAFBFC;
  cursor: pointer;
}

.info-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.info-header h2 { font-size: 22px; color: #303133; }

.desc { font-size: 14px; color: #606266; line-height: 1.8; margin-bottom: 20px; }

.section { margin-bottom: 20px; }
.section h4 { font-size: 15px; color: #303133; margin-bottom: 10px; }
.tags { display: flex; flex-wrap: wrap; gap: 8px; }

.resource-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  font-size: 14px;
  color: #303133;
  border-bottom: 1px solid #F2F6FC;
}

.resource-item:last-child { border-bottom: none; }
.resource-item .el-button { margin-left: auto; }
</style>
