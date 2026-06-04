<script setup>
import { useRouter } from 'vue-router'
import { courses, todayPlan } from '../mock/courses.js'

const router = useRouter()

const stats = [
  { label: '学习课程', value: '3', icon: 'Reading', color: '#409EFF' },
  { label: '学习时长', value: '2.6小时', icon: 'Timer', color: '#67C23A' },
  { label: '待完成任务', value: '36次', icon: 'Document', color: '#E6A23C' },
  { label: '积分', value: '56', icon: 'Trophy', color: '#F56C6C' },
]

const myCourses = courses.slice(0, 3)
const planDone = todayPlan.filter(t => t.done).length
</script>

<template>
  <div class="home">
    <div class="welcome-card">
      <div class="welcome-text">
        <h2>欢迎回来，同学！</h2>
        <p class="sub">今日学习概况：已完成 {{ planDone }}/{{ todayPlan.length }} 项任务</p>
        <div class="welcome-btns">
          <el-button type="primary" size="large" @click="router.push('/courses')">继续学习</el-button>
          <el-button size="large" @click="router.push('/courses')">查看学习计划</el-button>
        </div>
      </div>
      <div class="welcome-illustration">
        <img src="/images/banners/welcome-student.jpg" alt="学习" class="welcome-img" />
      </div>
    </div>

    <div class="stats-row">
      <div v-for="s in stats" :key="s.label" class="stat-card">
        <div class="stat-icon" :style="{ background: s.color + '15', color: s.color }">
          <el-icon :size="24"><component :is="s.icon" /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ s.value }}</div>
          <div class="stat-label">{{ s.label }}</div>
        </div>
      </div>
    </div>

    <div class="main-row">
      <div class="left-col">
        <div class="card">
          <div class="card-header">
            <h3>我的课程</h3>
            <el-link type="primary" @click="router.push('/courses')">查看全部</el-link>
          </div>
          <div v-for="c in myCourses" :key="c.id" class="course-item" @click="router.push(`/courses/${c.id}`)">
            <div class="course-thumb">
              <img v-if="c.cover" :src="c.cover" :alt="c.name" class="course-thumb-img" />
              <el-icon v-else :size="28" color="#409EFF"><Reading /></el-icon>
            </div>
            <div class="course-info">
              <div class="course-name">{{ c.name }}</div>
              <el-progress :percentage="c.progress" :stroke-width="6" style="width:200px" />
            </div>
            <el-button size="small" type="primary" @click.stop="router.push(`/courses/${c.id}`)">继续学习</el-button>
          </div>
        </div>
      </div>
      <div class="right-col">
        <div class="card">
          <div class="card-header">
            <h3>今日学习计划</h3>
            <el-text type="info" size="small">已完成 {{ planDone }}/{{ todayPlan.length }}</el-text>
          </div>
          <div v-for="t in todayPlan" :key="t.id" class="plan-item">
            <el-icon :size="18" :color="t.done ? '#67C23A' : '#C0C4CC'">
              <component :is="t.done ? 'CircleCheckFilled' : 'CircleCheck'" />
            </el-icon>
            <span :class="{ done: t.done }">{{ t.title }}</span>
            <el-tag size="small" :type="t.done ? 'success' : 'info'">{{ t.type }}</el-tag>
          </div>
        </div>
        <div class="card ai-card" @click="router.push('/ai')">
          <div class="ai-icon">
            <el-icon :size="36" color="#409EFF"><ChatDotRound /></el-icon>
          </div>
          <div>
            <h3>AI学习伙伴</h3>
            <p class="ai-desc">有问题？AI助手随时为您解答</p>
          </div>
          <el-button type="primary" size="small" @click.stop="router.push('/ai')">开始对话</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home { display: flex; flex-direction: column; gap: 20px; }

.welcome-card {
  background: linear-gradient(135deg, #409EFF 0%, #66B1FF 100%);
  border-radius: 12px;
  padding: 32px 40px;
  color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  overflow: hidden;
}

.welcome-card::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 50%;
  height: 100%;
  background: url('/images/features/ai-illustration.jpg') center/cover no-repeat;
  opacity: 0.15;
  z-index: 0;
}

.welcome-text h2 { font-size: 28px; margin-bottom: 8px; }
.welcome-text .sub { opacity: 0.9; margin-bottom: 20px; }
.welcome-btns { display: flex; gap: 12px; }
.welcome-text { position: relative; z-index: 1; }
.welcome-illustration {
  width: 200px;
  height: 140px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
  position: relative;
  z-index: 1;
}
.welcome-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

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
}

.stat-value { font-size: 22px; font-weight: 700; color: #303133; }
.stat-label { font-size: 13px; color: #909399; margin-top: 2px; }

.main-row {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 20px;
}

.card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.card-header h3 { font-size: 16px; color: #303133; }

.course-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid #F2F6FC;
  cursor: pointer;
  transition: background 0.2s;
}

.course-item:hover { background: #FAFAFA; margin: 0 -20px; padding: 12px 20px; border-radius: 8px; }
.course-item:last-child { border-bottom: none; }

.course-thumb {
  width: 56px;
  height: 56px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
  background: #f0f2f5;
}

.course-thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
}

.course-info { flex: 1; }
.course-name { font-size: 14px; font-weight: 500; color: #303133; margin-bottom: 8px; }

.right-col { display: flex; flex-direction: column; gap: 16px; }

.plan-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  font-size: 14px;
  color: #303133;
}

.plan-item .done { color: #C0C4CC; text-decoration: line-through; }
.plan-item .el-tag { margin-left: auto; }

.ai-card {
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: box-shadow 0.2s;
}

.ai-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
.ai-icon { flex-shrink: 0; }
.ai-card h3 { font-size: 15px; margin-bottom: 4px; }
.ai-desc { font-size: 13px; color: #909399; }
</style>
