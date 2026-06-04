<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { quizStats } from '../mock/user.js'

const route = useRoute()
const router = useRouter()
const courseId = route.params.courseId

const stats = [
  { label: '总测验次数', value: quizStats.totalQuizzes, icon: 'Document', color: '#409EFF' },
  { label: '平均分', value: quizStats.avgScore, icon: 'TrendCharts', color: '#67C23A' },
  { label: '最高分', value: quizStats.highestScore, icon: 'Trophy', color: '#E6A23C' },
  { label: '完成率', value: quizStats.completionRate + '%', icon: 'CircleCheck', color: '#F56C6C' },
]

const days = ['日', '一', '二', '三', '四', '五', '六']

const colorMap = ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39']
const getColor = (v) => colorMap[Math.min(v, 4)]

const lineOption = computed(() => ({
  tooltip: { trigger: 'axis' },
  grid: { top: 20, right: 20, bottom: 30, left: 50 },
  xAxis: {
    type: 'category',
    data: quizStats.scoreHistory.map(s => s.date),
    axisLine: { lineStyle: { color: '#DCDFE6' } },
    axisLabel: { color: '#909399', fontSize: 11 },
  },
  yAxis: {
    type: 'value',
    min: 50,
    max: 100,
    axisLine: { show: false },
    splitLine: { lineStyle: { color: '#F2F6FC' } },
    axisLabel: { color: '#909399', fontSize: 11 },
  },
  series: [{
    type: 'line',
    data: quizStats.scoreHistory.map(s => s.score),
    smooth: true,
    symbol: 'circle',
    symbolSize: 8,
    lineStyle: { color: '#409EFF', width: 3 },
    itemStyle: { color: '#409EFF' },
    areaStyle: {
      color: {
        type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
        colorStops: [
          { offset: 0, color: 'rgba(64,158,255,0.25)' },
          { offset: 1, color: 'rgba(64,158,255,0.02)' },
        ],
      },
    },
  }],
}))

const pieOption = computed(() => ({
  tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
  legend: { orient: 'vertical', right: 10, top: 'center', textStyle: { color: '#606266', fontSize: 13 } },
  series: [{
    type: 'pie',
    radius: ['48%', '80%'],
    center: ['40%', '50%'],
    avoidLabelOverlap: false,
    itemStyle: { borderRadius: 8, borderColor: '#fff', borderWidth: 3 },
    label: { show: false },
    emphasis: { label: { show: true, fontSize: 15, fontWeight: 'bold' } },
    data: quizStats.taskBreakdown.map((item, i) => ({
      ...item,
      itemStyle: { color: ['#67C23A', '#E6A23C', '#C0C4CC'][i] },
    })),
  }],
}))

const statusType = (s) => {
  if (s === '已完成') return 'success'
  if (s === '进行中') return 'primary'
  return 'info'
}

const startQuiz = () => {
  router.push(`/quiz/${courseId}`)
}
</script>

<template>
  <div class="dashboard-page">
    <div class="page-header">
      <h2>作业测评</h2>
      <el-button type="primary" size="large" @click="startQuiz">
        <el-icon><EditPen /></el-icon> 开始新测验
      </el-button>
    </div>

    <div class="stats-row">
      <div v-for="s in stats" :key="s.label" class="stat-card">
        <div class="stat-icon" :style="{ background: s.color + '15', color: s.color }">
          <el-icon :size="24"><component :is="s.icon" /></el-icon>
        </div>
        <div>
          <div class="stat-value">{{ s.value }}</div>
          <div class="stat-label">{{ s.label }}</div>
        </div>
      </div>
    </div>

    <div class="charts-row">
      <div class="card pie-card">
        <h3>任务完成情况</h3>
        <div class="pie-wrapper">
          <v-chart :option="pieOption" style="height: 340px" autoresize />
        </div>
      </div>

      <div class="charts-right">
        <div class="card">
          <h3>得分趋势</h3>
          <v-chart :option="lineOption" style="height: 180px" autoresize />
        </div>
        <div class="card activity-card">
          <h3>做题记录</h3>
          <div class="heatmap">
            <div class="heatmap-days">
              <span v-for="d in days" :key="d">{{ d }}</span>
            </div>
            <div class="heatmap-grid">
              <div v-for="(week, wi) in quizStats.activityGrid" :key="wi" class="heatmap-week">
                <div
                  v-for="(val, di) in week"
                  :key="di"
                  class="heatmap-cell"
                  :style="{ background: getColor(val) }"
                  :title="`做题活跃度: ${['无', '少量', '适中', '较多', '大量'][val]}`"
                />
              </div>
            </div>
            <div class="heatmap-legend">
              <span>少</span>
              <div v-for="c in colorMap" :key="c" class="heatmap-cell" :style="{ background: c }" />
              <span>多</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="card quiz-list-card">
      <div class="card-header">
        <h3>测验列表</h3>
        <el-text type="info" size="small">共 {{ quizStats.quizList.length }} 项</el-text>
      </div>
      <div class="quiz-list">
        <div
          v-for="q in quizStats.quizList"
          :key="q.id"
          class="quiz-item"
          @click="q.status !== '未开始' ? router.push(`/quiz/${courseId}`) : null"
        >
          <div class="quiz-item-left">
            <el-icon :size="20" :color="q.status === '已完成' ? '#67C23A' : q.status === '进行中' ? '#409EFF' : '#C0C4CC'">
              <component :is="q.status === '已完成' ? 'CircleCheckFilled' : q.status === '进行中' ? 'Loading' : 'Document'" />
            </el-icon>
            <div class="quiz-item-info">
              <div class="quiz-item-title">{{ q.title }}</div>
              <div class="quiz-item-meta">{{ q.date }} · {{ q.total }} 题</div>
            </div>
          </div>
          <div class="quiz-item-right">
            <span v-if="q.score !== null" class="quiz-score">{{ q.score }}分</span>
            <el-tag :type="statusType(q.status)" size="small">{{ q.status }}</el-tag>
            <el-icon class="quiz-arrow"><ArrowRight /></el-icon>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard-page { display: flex; flex-direction: column; gap: 20px; }

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.page-header h2 { font-size: 22px; color: #303133; }

.stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }

.stat-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-value { font-size: 22px; font-weight: 700; color: #303133; }
.stat-label { font-size: 13px; color: #909399; margin-top: 2px; }

.charts-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }

.card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.card h3 { font-size: 16px; color: #303133; margin-bottom: 16px; }

.charts-right { display: flex; flex-direction: column; gap: 20px; }

.pie-card { display: flex; flex-direction: column; }
.pie-wrapper { flex: 1; display: flex; align-items: center; justify-content: center; }

.heatmap { display: flex; flex-direction: column; gap: 8px; }

.heatmap-days {
  display: flex;
  gap: 3px;
  padding-left: 24px;
}

.heatmap-days span {
  width: 14px;
  font-size: 10px;
  color: #909399;
  text-align: center;
}

.heatmap-grid { display: flex; gap: 3px; }

.heatmap-week { display: flex; flex-direction: column; gap: 3px; }

.heatmap-cell {
  width: 14px;
  height: 14px;
  border-radius: 2px;
  cursor: pointer;
}

.heatmap-legend {
  display: flex;
  align-items: center;
  gap: 3px;
  justify-content: flex-end;
  font-size: 10px;
  color: #909399;
  margin-top: 4px;
}

.heatmap-legend span { margin: 0 4px; }

.quiz-list-card .card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.quiz-list { display: flex; flex-direction: column; }

.quiz-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 8px;
  border-bottom: 1px solid #F2F6FC;
  cursor: pointer;
  transition: background 0.2s;
  border-radius: 8px;
}

.quiz-item:hover { background: #FAFAFA; }
.quiz-item:last-child { border-bottom: none; }

.quiz-item-left { display: flex; align-items: center; gap: 12px; }

.quiz-item-title { font-size: 14px; color: #303133; font-weight: 500; }
.quiz-item-meta { font-size: 12px; color: #909399; margin-top: 2px; }

.quiz-item-right { display: flex; align-items: center; gap: 12px; }

.quiz-score { font-size: 16px; font-weight: 700; color: #409EFF; }

.quiz-arrow { color: #C0C4CC; }
</style>
