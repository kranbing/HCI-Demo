<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const result = ref({ score: 85, total: 10, time: 15 })

onMounted(() => {
  const stored = sessionStorage.getItem('quizResult')
  if (stored) {
    const r = JSON.parse(stored)
    result.value = { score: r.score, total: r.total, time: r.time }
  }
})
</script>

<template>
  <div class="success-page">
    <div class="success-card">
      <div class="success-icon">
        <el-icon :size="64" color="#67C23A"><CircleCheckFilled /></el-icon>
      </div>
      <h2>提交成功！</h2>
      <p class="success-desc">您的作业已成功提交，系统正在生成学习反馈。</p>

      <div class="result-stats">
        <div class="result-item">
          <div class="result-value">{{ result.score }}分</div>
          <div class="result-label">得分</div>
        </div>
        <div class="result-item">
          <div class="result-value">{{ result.total }}/{{ result.total }}题</div>
          <div class="result-label">已答题</div>
        </div>
        <div class="result-item">
          <div class="result-value">{{ result.time }}分钟</div>
          <div class="result-label">用时</div>
        </div>
      </div>

      <div class="success-actions">
        <el-button type="primary" size="large" @click="router.push('/quiz-result/1')">查看结果</el-button>
        <el-button size="large" @click="router.push('/courses/1')">返回课程</el-button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.success-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 70vh;
}

.success-card {
  background: #fff;
  border-radius: 16px;
  padding: 48px 60px;
  text-align: center;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}

.success-icon { margin-bottom: 20px; }

.success-card h2 {
  font-size: 28px;
  color: #303133;
  margin-bottom: 8px;
}

.success-desc {
  font-size: 15px;
  color: #909399;
  margin-bottom: 32px;
}

.result-stats {
  display: flex;
  gap: 48px;
  justify-content: center;
  margin-bottom: 36px;
}

.result-item { text-align: center; }

.result-value {
  font-size: 28px;
  font-weight: 700;
  color: #409EFF;
  margin-bottom: 4px;
}

.result-label {
  font-size: 14px;
  color: #909399;
}

.success-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
}
</style>
