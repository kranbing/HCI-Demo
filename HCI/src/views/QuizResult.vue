<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const result = ref({ score: 85, correct: 17, wrong: 3, time: 42 })
const knowledgeScores = ref([
  { name: '监督学习基础', score: 90 },
  { name: '模型评估指标', score: 75 },
  { name: '决策树分类', score: 60 },
  { name: '实验设计与分析', score: 85 },
])

onMounted(() => {
  const stored = sessionStorage.getItem('quizResult')
  if (stored) {
    const r = JSON.parse(stored)
    result.value = { score: r.score, correct: r.correct, wrong: r.wrong, time: r.time }
  }
})

const suggestions = [
  { icon: 'Reading', text: '学习薄弱知识点', action: () => router.push('/knowledge') },
  { icon: 'EditPen', text: '完成错题强化训练', action: () => router.push('/wrong-questions') },
  { icon: 'Document', text: '阅读相关学习资料', action: () => router.push('/courses') },
]
</script>

<template>
  <div class="result-page">
    <div class="result-main">
      <div class="card">
        <h2>测评结果</h2>
        <div class="score-card">
          <div class="score-circle">
            <span class="score-num">{{ result.score }}</span>
            <span class="score-total">/100</span>
          </div>
          <div class="score-details">
            <div class="detail-item">
              <span class="detail-label">正确题数</span>
              <span class="detail-value correct">{{ result.correct }}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">错误题数</span>
              <span class="detail-value wrong">{{ result.wrong }}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">用时</span>
              <span class="detail-value">{{ result.time }}分钟</span>
            </div>
          </div>
        </div>

        <div class="knowledge-section">
          <h3>知识点掌握情况</h3>
          <div v-for="k in knowledgeScores" :key="k.name" class="knowledge-item">
            <span class="k-name">{{ k.name }}</span>
            <el-progress :percentage="k.score" :stroke-width="8" style="flex:1" :color="k.score >= 80 ? '#67C23A' : k.score >= 60 ? '#E6A23C' : '#F56C6C'" />
            <span class="k-score">{{ k.score }}%</span>
          </div>
        </div>

        <div class="result-actions">
          <el-button type="primary" @click="router.push('/wrong-questions')">错题回顾</el-button>
          <el-button @click="router.push('/courses')">返回课程</el-button>
        </div>
      </div>
    </div>

    <div class="result-side">
      <div class="card">
        <h3>后续建议</h3>
        <div v-for="s in suggestions" :key="s.text" class="suggest-item" @click="s.action()">
          <el-icon :size="20" color="#409EFF"><component :is="s.icon" /></el-icon>
          <span>{{ s.text }}</span>
          <el-icon><ArrowRight /></el-icon>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.result-page { display: grid; grid-template-columns: 1fr 300px; gap: 20px; }

.card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.card h2 { font-size: 22px; color: #303133; margin-bottom: 24px; }
.card h3 { font-size: 16px; color: #303133; margin-bottom: 16px; }

.score-card {
  display: flex;
  align-items: center;
  gap: 40px;
  margin-bottom: 32px;
  padding: 24px;
  background: #F5F7FA;
  border-radius: 12px;
}

.score-circle {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.score-num { font-size: 56px; font-weight: 700; color: #409EFF; }
.score-total { font-size: 20px; color: #909399; }

.score-details { display: flex; gap: 32px; }
.detail-label { font-size: 13px; color: #909399; display: block; margin-bottom: 4px; }
.detail-value { font-size: 22px; font-weight: 600; color: #303133; }
.detail-value.correct { color: #67C23A; }
.detail-value.wrong { color: #F56C6C; }

.knowledge-section { margin-bottom: 24px; }

.knowledge-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
}

.k-name { font-size: 14px; color: #303133; width: 120px; flex-shrink: 0; }
.k-score { font-size: 14px; font-weight: 600; color: #303133; width: 40px; text-align: right; }

.result-actions { display: flex; gap: 12px; }

.result-side .card h3 { font-size: 16px; color: #303133; margin-bottom: 16px; }

.suggest-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 14px;
  color: #303133;
  margin-bottom: 8px;
}

.suggest-item:hover { background: #ECF5FF; }
.suggest-item .el-icon:last-child { margin-left: auto; color: #C0C4CC; }
</style>
