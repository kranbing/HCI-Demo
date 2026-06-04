<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { courses, todayPlan } from '../mock/courses.js'

const router = useRouter()
const activeFilter = ref('all')
const favorites = ref(new Set([3]))

const filters = [
  { key: 'all', label: '全部' },
  { key: 'ongoing', label: '进行中' },
  { key: 'completed', label: '已完成' },
  { key: 'favorite', label: '收藏' },
]

const filteredCourses = computed(() => {
  let list = [...courses]
  if (activeFilter.value === 'ongoing') list = list.filter(c => c.status === '进行中')
  if (activeFilter.value === 'completed') list = list.filter(c => c.status === '已完成')
  if (activeFilter.value === 'favorite') list = list.filter(c => favorites.value.has(c.id))
  return list
})

const toggleFav = (id) => {
  if (favorites.value.has(id)) favorites.value.delete(id)
  else favorites.value.add(id)
}
</script>

<template>
  <div class="courses-page">
    <div class="main-area">
      <h2 class="page-title">我的课程</h2>
      <div class="filter-tabs">
        <div
          v-for="f in filters"
          :key="f.key"
          class="filter-tab"
          :class="{ active: activeFilter === f.key }"
          @click="activeFilter = f.key"
        >
          {{ f.label }}
        </div>
      </div>
      <div class="course-list">
        <div v-for="c in filteredCourses" :key="c.id" class="course-card" @click="router.push(`/courses/${c.id}`)">
          <div class="course-cover">
            <img v-if="c.cover" :src="c.cover" :alt="c.name" class="course-cover-img" />
            <el-icon v-else :size="32" color="#409EFF"><Reading /></el-icon>
          </div>
          <div class="course-body">
            <div class="course-top">
              <h3>{{ c.name }}</h3>
              <el-icon
                :size="18"
                :color="favorites.has(c.id) ? '#E6A23C' : '#C0C4CC'"
                @click.stop="toggleFav(c.id)"
                style="cursor:pointer"
              >
                <component :is="favorites.has(c.id) ? 'StarFilled' : 'Star'" />
              </el-icon>
            </div>
            <p class="course-desc">{{ c.desc }}</p>
            <div class="course-footer">
              <div class="progress-wrap">
                <el-progress :percentage="c.progress" :stroke-width="6" style="width:180px" />
                <span class="progress-text">{{ c.progress }}%</span>
              </div>
              <el-button size="small" type="primary" @click.stop="router.push(`/courses/${c.id}`)">继续学习</el-button>
            </div>
          </div>
        </div>
        <el-empty v-if="filteredCourses.length === 0" description="暂无课程" />
      </div>
    </div>
    <div class="side-area">
      <div class="card">
        <h3 class="card-title">学习计划</h3>
        <div v-for="t in todayPlan" :key="t.id" class="plan-item">
          <el-icon :size="16" :color="t.done ? '#67C23A' : '#C0C4CC'">
            <component :is="t.done ? 'CircleCheckFilled' : 'CircleCheck'" />
          </el-icon>
          <span :class="{ done: t.done }">{{ t.title }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.courses-page {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 20px;
}

.page-title { font-size: 22px; color: #303133; margin-bottom: 16px; }

.filter-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}

.filter-tab {
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  background: #fff;
  color: #606266;
  border: 1px solid #EBEEF5;
  transition: all 0.2s;
}

.filter-tab.active {
  background: #409EFF;
  color: #fff;
  border-color: #409EFF;
}

.course-list { display: flex; flex-direction: column; gap: 16px; }

.course-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  gap: 20px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
  cursor: pointer;
  transition: box-shadow 0.2s;
}

.course-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }

.course-cover {
  width: 100px;
  height: 100px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
  background: #f0f2f5;
}

.course-cover-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
}

.course-body { flex: 1; display: flex; flex-direction: column; }
.course-top { display: flex; justify-content: space-between; align-items: flex-start; }
.course-top h3 { font-size: 16px; color: #303133; margin-bottom: 6px; }
.course-desc { font-size: 13px; color: #909399; line-height: 1.5; flex: 1; margin-bottom: 12px; }

.course-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.progress-wrap { display: flex; align-items: center; gap: 8px; }
.progress-text { font-size: 13px; color: #409EFF; font-weight: 600; }

.side-area .card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.card-title { font-size: 16px; color: #303133; margin-bottom: 16px; }

.plan-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  font-size: 14px;
  color: #303133;
  border-bottom: 1px solid #F2F6FC;
}

.plan-item:last-child { border-bottom: none; }
.plan-item .done { color: #C0C4CC; text-decoration: line-through; }
</style>
