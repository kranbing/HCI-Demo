<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const wrongQuestions = ref([])
const activeIndex = ref(0)

onMounted(() => {
  const stored = sessionStorage.getItem('quizResult')
  if (stored) {
    const r = JSON.parse(stored)
    const wrongs = []
    r.questions.forEach((q, i) => {
      if (r.answers[i] !== undefined && r.answers[i] !== q.answer) {
        wrongs.push({ ...q, userAnswer: r.answers[i] })
      }
    })
    // If no wrong answers from session, use mock data
    if (wrongs.length === 0) {
      wrongQuestions.value = [
        {
          id: 1,
          question: '以下哪个不是过拟合的常见解决方法？',
          options: ['增加训练数据', '使用正则化', '增加模型复杂度', '使用Dropout'],
          answer: 2,
          userAnswer: 1,
          explanation: '增加模型复杂度通常会加重过拟合。解决过拟合的方法包括：增加训练数据、使用正则化（L1/L2）、使用Dropout、早停法、数据增强等。',
          knowledgePoint: '模型评估指标',
        },
        {
          id: 2,
          question: 'PCA（主成分分析）属于什么类型的降维方法？',
          options: ['线性降维', '非线性降维', '特征选择', '特征提取'],
          answer: 0,
          userAnswer: 3,
          explanation: 'PCA是一种线性降维方法，通过正交变换将可能相关的变量转换为线性不相关的变量（主成分）。它属于特征提取而非特征选择。',
          knowledgePoint: '降维方法',
        },
      ]
    } else {
      wrongQuestions.value = wrongs
    }
  } else {
    wrongQuestions.value = [
      {
        id: 1,
        question: '以下哪个不是过拟合的常见解决方法？',
        options: ['增加训练数据', '使用正则化', '增加模型复杂度', '使用Dropout'],
        answer: 2,
        userAnswer: 1,
        explanation: '增加模型复杂度通常会加重过拟合。解决过拟合的方法包括：增加训练数据、使用正则化（L1/L2）、使用Dropout、早停法、数据增强等。',
        knowledgePoint: '模型评估指标',
      },
    ]
  }
})

const currentQ = computed(() => wrongQuestions.value[activeIndex.value])
const addedToBook = ref(new Set())

const addToBook = (id) => {
  addedToBook.value.add(id)
  ElMessage.success('已加入错题本')
}
</script>

<template>
  <div class="wrong-page">
    <h2 class="page-title">错题解析</h2>
    <div class="wrong-body">
      <div class="wrong-list">
        <div
          v-for="(q, i) in wrongQuestions"
          :key="q.id || i"
          class="wrong-item"
          :class="{ active: activeIndex === i }"
          @click="activeIndex = i"
        >
          <span class="item-num">{{ i + 1 }}</span>
          <span class="item-text">{{ q.question?.substring(0, 20) }}...</span>
        </div>
      </div>

      <div class="wrong-detail" v-if="currentQ">
        <div class="card">
          <h3>{{ currentQ.question }}</h3>

          <div class="options">
            <div
              v-for="(opt, i) in currentQ.options"
              :key="i"
              class="option-item"
              :class="{ correct: i === currentQ.answer, wrong: i === currentQ.userAnswer }"
            >
              <span class="option-letter">{{ ['A', 'B', 'C', 'D'][i] }}</span>
              <span>{{ opt }}</span>
              <el-icon v-if="i === currentQ.answer" class="icon"><CircleCheckFilled /></el-icon>
              <el-icon v-if="i === currentQ.userAnswer && i !== currentQ.answer" class="icon"><CircleCloseFilled /></el-icon>
            </div>
          </div>

          <div class="explanation">
            <h4>解析</h4>
            <p>{{ currentQ.explanation }}</p>
          </div>

          <div class="meta-info">
            <span>关联知识点：<el-tag size="small" type="primary" effect="plain">{{ currentQ.knowledgePoint }}</el-tag></span>
          </div>

          <div class="detail-actions">
            <el-button :type="addedToBook.has(currentQ.id) ? 'success' : 'primary'" @click="addToBook(currentQ.id)">
              {{ addedToBook.has(currentQ.id) ? '已加入错题本' : '加入错题本' }}
            </el-button>
            <el-button @click="router.push(`/knowledge/${currentQ.knowledgePoint}`)">查看知识点</el-button>
            <el-button @click="router.push('/quiz/1')">再练一题</el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wrong-page { display: flex; flex-direction: column; gap: 20px; }
.page-title { font-size: 22px; color: #303133; }

.wrong-body { display: grid; grid-template-columns: 240px 1fr; gap: 20px; }

.wrong-list {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.wrong-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  margin-bottom: 4px;
  font-size: 13px;
  color: #606266;
}

.wrong-item:hover { background: #F5F7FA; }
.wrong-item.active { background: #FEF0F0; }

.item-num {
  width: 24px;
  height: 24px;
  background: #F56C6C;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  flex-shrink: 0;
}

.card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.card h3 { font-size: 17px; color: #303133; line-height: 1.6; margin-bottom: 20px; }

.options { display: flex; flex-direction: column; gap: 10px; margin-bottom: 24px; }

.option-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border: 2px solid #EBEEF5;
  border-radius: 8px;
  font-size: 14px;
  color: #303133;
}

.option-item.correct { border-color: #67C23A; background: #F0F9FF; }
.option-item.wrong { border-color: #F56C6C; background: #FEF0F0; }

.option-letter {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #F5F7FA;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 12px;
  flex-shrink: 0;
}

.option-item.correct .option-letter { background: #67C23A; color: #fff; }
.option-item.wrong .option-letter { background: #F56C6C; color: #fff; }

.icon { margin-left: auto; }
.option-item.correct .icon { color: #67C23A; }
.option-item.wrong .icon { color: #F56C6C; }

.explanation {
  background: #F5F7FA;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
}

.explanation h4 { font-size: 14px; color: #303133; margin-bottom: 8px; }
.explanation p { font-size: 14px; color: #606266; line-height: 1.7; }

.meta-info { margin-bottom: 20px; font-size: 14px; color: #606266; }
.detail-actions { display: flex; gap: 10px; }
</style>
