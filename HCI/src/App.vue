<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { userInfo, notifications } from './mock/user.js'

const route = useRoute()
const router = useRouter()

const noLayout = computed(() => route.meta.noLayout)

const navItems = [
  { path: '/home', label: '首页', icon: 'HomeFilled' },
  { path: '/courses', label: '我的课程', icon: 'Reading' },
  { path: '/ai', label: 'AI学习伙伴', icon: 'ChatDotRound' },
  { path: '/knowledge', label: '知识图谱', icon: 'Share' },
  { path: '/quiz-dashboard/1', label: '作业测评', icon: 'EditPen' },
  { path: '/discussion', label: '讨论区', icon: 'ChatLineSquare' },
  { path: '/profile', label: '个人中心', icon: 'User' },
]

const isActive = (path) => {
  if (path === '/quiz-dashboard/1') return route.path.startsWith('/quiz') || route.path.startsWith('/quiz-dashboard') || route.path === '/wrong-questions'
  return route.path.startsWith(path)
}

const unreadCount = notifications.filter(n => !n.read).length
</script>

<template>
  <div v-if="noLayout">
    <router-view />
  </div>
  <div v-else class="layout">
    <aside class="sidebar">
      <div class="logo" @click="router.push('/home')">
        <el-icon :size="28" color="#409EFF"><Monitor /></el-icon>
        <span class="logo-text">智慧学伴</span>
      </div>
      <nav class="nav-list">
        <div
          v-for="item in navItems"
          :key="item.path"
          class="nav-item"
          :class="{ active: isActive(item.path) }"
          @click="router.push(item.path)"
        >
          <el-icon :size="20"><component :is="item.icon" /></el-icon>
          <span>{{ item.label }}</span>
        </div>
      </nav>
    </aside>
    <div class="main-wrapper">
      <header class="topbar">
        <el-input
          placeholder="搜索课程、知识点、资料..."
          prefix-icon="Search"
          style="width: 360px"
          size="large"
        />
        <div class="topbar-right">
          <el-badge :value="unreadCount" :hidden="unreadCount === 0" class="badge">
            <el-icon :size="22" class="clickable"><Bell /></el-icon>
          </el-badge>
          <el-avatar :size="36" src="" style="background: #409EFF;">
            {{ userInfo.name[0] }}
          </el-avatar>
          <span class="username">{{ userInfo.name }}</span>
        </div>
      </header>
      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 220px;
  background: #fff;
  border-right: 1px solid #EBEEF5;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
}

.logo {
  height: 64px;
  display: flex;
  align-items: center;
  padding: 0 24px;
  gap: 10px;
  cursor: pointer;
  border-bottom: 1px solid #EBEEF5;
}

.logo-text {
  font-size: 20px;
  font-weight: 700;
  color: #303133;
}

.nav-list {
  flex: 1;
  padding: 12px 0;
  overflow-y: auto;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 24px;
  cursor: pointer;
  color: #606266;
  font-size: 15px;
  transition: all 0.2s;
  position: relative;
}

.nav-item:hover {
  background: #F5F7FA;
  color: #409EFF;
}

.nav-item.active {
  background: #ECF5FF;
  color: #409EFF;
  font-weight: 500;
}

.nav-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 8px;
  bottom: 8px;
  width: 3px;
  background: #409EFF;
  border-radius: 0 2px 2px 0;
}

.main-wrapper {
  flex: 1;
  margin-left: 220px;
  display: flex;
  flex-direction: column;
}

.topbar {
  height: 64px;
  background: #fff;
  border-bottom: 1px solid #EBEEF5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  position: sticky;
  top: 0;
  z-index: 50;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.badge {
  cursor: pointer;
}

.clickable {
  cursor: pointer;
  color: #606266;
}

.clickable:hover {
  color: #409EFF;
}

.username {
  font-size: 14px;
  color: #303133;
  font-weight: 500;
}

.content {
  flex: 1;
  padding: 24px;
  background: #F7FAFC;
}
</style>
