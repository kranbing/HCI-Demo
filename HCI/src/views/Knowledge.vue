<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { knowledgeGraphs } from '../mock/knowledge.js'

const router = useRouter()
const selectedCourse = ref('机器学习基础')
const courses = Object.keys(knowledgeGraphs)
const graph = computed(() => knowledgeGraphs[selectedCourse.value])
const canvasRef = ref(null)
const hoveredNode = ref(null)

const corePoints = computed(() => {
  return graph.value.nodes.filter(n => n.id !== graph.value.nodes[0]?.id).slice(0, 5)
})

onMounted(() => {
  drawGraph()
})

const drawGraph = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  const w = canvas.width = canvas.offsetWidth * 2
  const h = canvas.height = canvas.offsetHeight * 2
  ctx.scale(2, 2)
  const dw = canvas.offsetWidth
  const dh = canvas.offsetHeight

  ctx.clearRect(0, 0, dw, dh)

  const g = graph.value
  const cx = dw / 2
  const cy = dh / 2
  const scaleX = (dw - 80) / 800
  const scaleY = (dh - 80) / 500

  // Draw edges
  ctx.strokeStyle = '#DCDFE6'
  ctx.lineWidth = 1.5
  g.edges.forEach(e => {
    const from = g.nodes.find(n => n.id === e.from)
    const to = g.nodes.find(n => n.id === e.to)
    if (from && to) {
      ctx.beginPath()
      ctx.moveTo(from.x * scaleX + 40, from.y * scaleY + 40)
      ctx.lineTo(to.x * scaleX + 40, to.y * scaleY + 40)
      ctx.stroke()
    }
  })

  // Draw nodes
  g.nodes.forEach((node, i) => {
    const x = node.x * scaleX + 40
    const y = node.y * scaleY + 40
    const isCenter = i === 0
    const r = isCenter ? 40 : 30

    // Circle
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fillStyle = isCenter ? '#409EFF' : (hoveredNode.value === node.id ? '#66B1FF' : '#ECF5FF')
    ctx.fill()
    ctx.strokeStyle = isCenter ? '#3A8EE6' : '#409EFF'
    ctx.lineWidth = isCenter ? 2 : 1.5
    ctx.stroke()

    // Text
    ctx.fillStyle = isCenter ? '#fff' : '#303133'
    ctx.font = isCenter ? 'bold 14px sans-serif' : '12px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(node.label, x, y)
  })
}

const handleCanvasClick = (e) => {
  const canvas = canvasRef.value
  const rect = canvas.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  const dw = canvas.offsetWidth
  const dh = canvas.offsetHeight
  const g = graph.value
  const scaleX = (dw - 80) / 800
  const scaleY = (dh - 80) / 500

  for (const node of g.nodes) {
    const nx = node.x * scaleX + 40
    const ny = node.y * scaleY + 40
    const r = node.id === g.nodes[0]?.id ? 40 : 30
    if (Math.hypot(x - nx, y - ny) < r) {
      router.push(`/knowledge/${node.label}`)
      return
    }
  }
}

const handleCanvasMove = (e) => {
  const canvas = canvasRef.value
  const rect = canvas.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  const dw = canvas.offsetWidth
  const dh = canvas.offsetHeight
  const g = graph.value
  const scaleX = (dw - 80) / 800
  const scaleY = (dh - 80) / 500

  let found = null
  for (const node of g.nodes) {
    const nx = node.x * scaleX + 40
    const ny = node.y * scaleY + 40
    const r = node.id === g.nodes[0]?.id ? 40 : 30
    if (Math.hypot(x - nx, y - ny) < r) {
      found = node.id
      break
    }
  }
  if (found !== hoveredNode.value) {
    hoveredNode.value = found
    canvas.style.cursor = found ? 'pointer' : 'default'
  }
}
</script>

<template>
  <div class="knowledge-page">
    <div class="page-header">
      <h2>知识图谱</h2>
      <el-select v-model="selectedCourse" style="width:200px" @change="drawGraph">
        <el-option v-for="c in courses" :key="c" :label="c" :value="c" />
      </el-select>
    </div>

    <div class="graph-body">
      <div class="graph-area">
        <div class="card">
          <canvas
            ref="canvasRef"
            class="graph-canvas"
            @click="handleCanvasClick"
            @mousemove="handleCanvasMove"
          />
        </div>
      </div>
      <div class="side-panel">
        <div class="card">
          <h3>核心知识点</h3>
          <div
            v-for="(n, i) in corePoints"
            :key="n.id"
            class="point-item"
            @click="router.push(`/knowledge/${n.label}`)"
          >
            <span class="point-num">{{ i + 1 }}</span>
            <span>{{ n.label }}</span>
            <el-icon><ArrowRight /></el-icon>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.knowledge-page { display: flex; flex-direction: column; gap: 20px; }

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-header h2 { font-size: 22px; color: #303133; }

.graph-body { display: grid; grid-template-columns: 1fr 280px; gap: 20px; }

.card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.graph-canvas {
  width: 100%;
  height: 480px;
  border-radius: 8px;
  background: #FAFBFC;
}

.side-panel .card h3 { font-size: 16px; color: #303133; margin-bottom: 16px; }

.point-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 14px;
  color: #303133;
}

.point-item:hover { background: #ECF5FF; }

.point-num {
  width: 28px;
  height: 28px;
  background: #409EFF;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
}

.point-item .el-icon { margin-left: auto; color: #C0C4CC; }
</style>
