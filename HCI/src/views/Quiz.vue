<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getRandomQuiz } from '../mock/questions.js'

const route = useRoute()
const router = useRouter()

const questions = ref([])
const currentIndex = ref(0)
const answers = ref({})
const showConfirm = ref(false)
const favorites = ref(new Set())

onMounted(() => {
  questions.value = getRandomQuiz(10)
})

const currentQ = computed(() => questions.value[currentIndex.value])
const answeredCount = computed(() => Object.keys(answers.value).length)
const isAnswered = computed(() => answers.value[currentIndex.value] !== undefined)
const isCorrect = computed(() => isAnswered.value && answers.value[currentIndex.value] === currentQ.value?.answer)
const isFavorited = computed(() => favorites.value.has(currentIndex.value))

const selectOption = (idx) => {
  if (isAnswered.value) return
  answers.value[currentIndex.value] = idx
}

const toggleFavorite = () => {
  if (favorites.value.has(currentIndex.value)) {
    favorites.value.delete(currentIndex.value)
  } else {
    favorites.value.add(currentIndex.value)
  }
}

const prev = () => {
  if (currentIndex.value > 0) currentIndex.value--
}

const next = () => {
  if (currentIndex.value < questions.value.length - 1) currentIndex.value++
}

const goTo = (idx) => {
  currentIndex.value = idx
}

const submit = () => {
  showConfirm.value = true
}

const confirmSubmit = () => {
  showConfirm.value = false
  let correct = 0
  questions.value.forEach((q, i) => {
    if (answers.value[i] === q.answer) correct++
  })
  const score = Math.round((correct / questions.value.length) * 100)

  sessionStorage.setItem('quizResult', JSON.stringify({
    score,
    correct,
    wrong: questions.value.length - correct,
    total: questions.value.length,
    time: Math.floor(Math.random() * 15) + 10,
    answers: answers.value,
    questions: questions.value,
  }))
  router.push('/quiz-success')
}

const relatedCourses = [
  { id: 1, name: '机器学习导论与实践', teacher: '李教授' },
  { id: 2, name: '高等数学专题突破', teacher: '王教授' },
]
</script>

<template>
  <div class="quiz-page">
    <!-- 左侧：题目区域 -->
    <div class="quiz-main">
      <div class="card">
        <div class="quiz-header">
          <h2>机器学习基础测验</h2>
          <span class="progress-text">第 {{ currentIndex + 1 }} 题 / 共 {{ questions.length }} 题</span>
        </div>

        <div v-if="currentQ" class="question-area">
          <div class="question-top">
            <p class="question-text">{{ currentQ.question }}</p>
            <el-button
              :type="isFavorited ? 'warning' : 'default'"
              :icon="isFavorited ? 'StarFilled' : 'Star'"
              circle
              size="small"
              @click="toggleFavorite"
              class="fav-btn"
            />
          </div>
          <div class="options">
            <div
              v-for="(opt, i) in currentQ.options"
              :key="i"
              class="option-item"
              :class="{
                selected: answers[currentIndex] === i,
                correct: isAnswered && i === currentQ.answer,
                wrong: isAnswered && answers[currentIndex] === i && i !== currentQ.answer
              }"
              @click="selectOption(i)"
            >
              <span class="option-letter">{{ ['A', 'B', 'C', 'D'][i] }}</span>
              <span>{{ opt }}</span>
              <el-icon v-if="isAnswered && i === currentQ.answer" class="check-icon" color="#67C23A"><CircleCheckFilled /></el-icon>
              <el-icon v-else-if="isAnswered && answers[currentIndex] === i && i !== currentQ.answer" class="check-icon" color="#F56C6C"><CircleCloseFilled /></el-icon>
            </div>
          </div>
        </div>

        <!-- 解析区域 -->
        <div v-if="isAnswered && currentQ" class="explanation-area">
          <div class="explanation-header">
            <el-icon :color="isCorrect ? '#67C23A' : '#F56C6C'" :size="20">
              <component :is="isCorrect ? 'CircleCheckFilled' : 'CircleCloseFilled'" />
            </el-icon>
            <span :style="{ color: isCorrect ? '#67C23A' : '#F56C6C', fontWeight: 600 }">
              {{ isCorrect ? '回答正确' : '回答错误' }}
            </span>
          </div>
          <div class="explanation-body">
            <h4>解析</h4>
            <p>{{ currentQ.explanation }}</p>
          </div>
          <div class="explanation-tags">
            <el-tag size="small" type="info">知识点：{{ currentQ.knowledgePoint }}</el-tag>
          </div>
        </div>

        <div class="quiz-actions">
          <el-button :disabled="currentIndex === 0" @click="prev">上一题</el-button>
          <el-button v-if="currentIndex < questions.length - 1" type="primary" @click="next">下一题</el-button>
          <el-button v-else type="success" @click="submit">提交测验</el-button>
        </div>
      </div>
    </div>

    <!-- 右侧：答题卡 + 推荐 + AI -->
    <div class="quiz-side">
      <div class="side-card">
        <h3>答题卡</h3>
        <div class="nav-grid">
          <div
            v-for="(q, i) in questions"
            :key="i"
            class="nav-dot"
            :class="{ active: currentIndex === i, answered: answers[i] !== undefined }"
            @click="goTo(i)"
          >
            {{ i + 1 }}
          </div>
        </div>
        <div class="nav-legend">
          <span><span class="dot answered"></span> 已答</span>
          <span><span class="dot"></span> 未答</span>
        </div>
        <el-button type="primary" style="width:100%;margin-top:16px" @click="submit">提交测验</el-button>
      </div>

      <div class="side-card">
        <h3>相关课程推荐</h3>
        <div
          v-for="c in relatedCourses"
          :key="c.id"
          class="recommend-item"
          @click="router.push(`/courses/${c.id}`)"
        >
          <el-icon :size="18" color="#409EFF"><Reading /></el-icon>
          <div>
            <div class="recommend-name">{{ c.name }}</div>
            <div class="recommend-teacher">{{ c.teacher }}</div>
          </div>
          <el-icon class="recommend-arrow"><ArrowRight /></el-icon>
        </div>
      </div>

      <div class="side-card ai-card" @click="router.push('/ai')">
        <el-icon :size="28" color="#409EFF"><ChatDotRound /></el-icon>
        <div>
          <h3 style="margin-bottom:0">问AI这道题</h3>
          <p class="ai-desc">不理解？让AI助手为你详细讲解</p>
        </div>
      </div>
    </div>

    <el-dialog v-model="showConfirm" title="确认提交" width="400px">
      <p>已答题目：{{ answeredCount }} / {{ questions.length }}</p>
      <p v-if="answeredCount < questions.length" style="color:#E6A23C;margin-top:8px">
        还有 {{ questions.length - answeredCount }} 题未作答，确定提交吗？
      </p>
      <template #footer>
        <el-button @click="showConfirm = false">继续答题</el-button>
        <el-button type="primary" @click="confirmSubmit">确认提交</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.quiz-page {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 20px;
}

/* 左侧题目区域 */
.quiz-main .card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.quiz-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.quiz-header h2 { font-size: 20px; color: #303133; }
.progress-text { font-size: 14px; color: #909399; }

.question-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.fav-btn { flex-shrink: 0; margin-top: 2px; }

.question-text {
  font-size: 16px;
  color: #303133;
  line-height: 1.7;
  margin-bottom: 24px;
  font-weight: 500;
  flex: 1;
}

.options { display: flex; flex-direction: column; gap: 12px; }

.option-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  border: 2px solid #EBEEF5;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 15px;
  color: #303133;
}

.option-item:hover:not(.correct):not(.wrong) { border-color: #B3D8FF; background: #F5F7FA; }
.option-item.selected { border-color: #409EFF; background: #ECF5FF; }
.option-item.correct { border-color: #67C23A; background: #F0F9EB; }
.option-item.wrong { border-color: #F56C6C; background: #FEF0F0; }

.option-letter {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #F5F7FA;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 13px;
  flex-shrink: 0;
}

.option-item.selected .option-letter { background: #409EFF; color: #fff; }
.option-item.correct .option-letter { background: #67C23A; color: #fff; }
.option-item.wrong .option-letter { background: #F56C6C; color: #fff; }

.check-icon { margin-left: auto; }

/* 解析区域 */
.explanation-area {
  margin-top: 24px;
  padding: 20px;
  background: #FAFBFC;
  border-radius: 10px;
  border: 1px solid #EBEEF5;
}

.explanation-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 15px;
}

.explanation-body h4 {
  font-size: 14px;
  color: #303133;
  margin-bottom: 8px;
}

.explanation-body p {
  font-size: 14px;
  color: #606266;
  line-height: 1.8;
}

.explanation-tags { margin-top: 12px; }

.quiz-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 32px;
  padding-top: 20px;
  border-top: 1px solid #F2F6FC;
}

/* 右侧边栏 */
.quiz-side {
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: sticky;
  top: 88px;
  height: calc(100vh - 120px);
}

.side-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.side-card h3 { font-size: 16px; color: #303133; margin-bottom: 16px; }

.nav-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
  margin-bottom: 16px;
}

.nav-dot {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  cursor: pointer;
  background: #F5F7FA;
  color: #606266;
  transition: all 0.2s;
}

.nav-dot.active { background: #409EFF; color: #fff; }
.nav-dot.answered { background: #ECF5FF; color: #409EFF; }
.nav-dot.answered.active { background: #409EFF; color: #fff; }

.nav-legend {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #909399;
}

.nav-legend span { display: flex; align-items: center; gap: 4px; }

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #F5F7FA;
  display: inline-block;
}

.dot.answered { background: #ECF5FF; }

/* 推荐课程 */
.recommend-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #F2F6FC;
  cursor: pointer;
  transition: background 0.2s;
  border-radius: 6px;
}

.recommend-item:last-child { border-bottom: none; }
.recommend-item:hover { background: #FAFAFA; }

.recommend-name { font-size: 13px; color: #303133; font-weight: 500; }
.recommend-teacher { font-size: 11px; color: #909399; margin-top: 2px; }
.recommend-arrow { margin-left: auto; color: #C0C4CC; }

/* AI 卡片 */
.ai-card {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: box-shadow 0.2s;
}

.ai-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
.ai-card h3 { font-size: 14px; }
.ai-desc { font-size: 12px; color: #909399; margin-top: 2px; }
</style>
