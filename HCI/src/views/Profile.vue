<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { userInfo } from '../mock/user.js'

const router = useRouter()
const showSettings = ref(false)
const user = ref({ ...userInfo })

const stats = [
  { label: '学习时长', value: `${user.value.totalHours}小时`, icon: 'Timer', color: '#409EFF' },
  { label: '学习课程', value: `${user.value.totalCourses}门`, icon: 'Reading', color: '#67C23A' },
  { label: '完成任务', value: `${user.value.totalTasks}个`, icon: 'CircleCheck', color: '#E6A23C' },
  { label: '连续学习', value: `${user.value.streak}天`, icon: 'TrendCharts', color: '#F56C6C' },
]

const settingsList = [
  { icon: 'Bell', label: '消息通知', desc: '管理推送和通知偏好' },
  { icon: 'User', label: '账号设置', desc: '修改个人信息和头像' },
  { icon: 'Lock', label: '隐私设置', desc: '管理隐私和安全选项' },
  { icon: 'Setting', label: '学习偏好', desc: '自定义学习目标和提醒' },
]

const handleLogout = () => {
  ElMessageBox.confirm('确定退出登录？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    router.push('/login')
  }).catch(() => {})
}
</script>

<template>
  <div class="profile-page">
    <div class="profile-card">
      <div class="profile-header">
        <el-avatar :size="80" style="background:#409EFF;font-size:32px">{{ user.name[0] }}</el-avatar>
        <div class="profile-info">
          <h2>{{ user.name }}</h2>
          <p class="school">{{ user.school }} · {{ user.major }}</p>
          <div class="profile-tags">
            <el-tag type="primary" effect="plain">{{ user.level }}</el-tag>
            <el-tag type="warning" effect="plain">积分 {{ user.points }}</el-tag>
          </div>
          <p class="email"><el-icon><Message /></el-icon> {{ user.email }}</p>
        </div>
      </div>
    </div>

    <div class="stats-grid">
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

    <div class="settings-card">
      <h3>设置</h3>
      <div
        v-for="s in settingsList"
        :key="s.label"
        class="setting-item"
        @click="s.label === '账号设置' ? showSettings = true : null"
      >
        <div class="setting-icon">
          <el-icon :size="20" color="#409EFF"><component :is="s.icon" /></el-icon>
        </div>
        <div>
          <div class="setting-label">{{ s.label }}</div>
          <div class="setting-desc">{{ s.desc }}</div>
        </div>
        <el-icon class="setting-arrow"><ArrowRight /></el-icon>
      </div>
      <div class="setting-item logout" @click="handleLogout">
        <div class="setting-icon" style="background:#FEF0F0">
          <el-icon :size="20" color="#F56C6C"><SwitchButton /></el-icon>
        </div>
        <div>
          <div class="setting-label" style="color:#F56C6C">退出登录</div>
        </div>
      </div>
    </div>

    <el-dialog v-model="showSettings" title="账号设置" width="500px">
      <el-form label-width="80px">
        <el-form-item label="姓名">
          <el-input v-model="user.name" />
        </el-form-item>
        <el-form-item label="学校">
          <el-input v-model="user.school" />
        </el-form-item>
        <el-form-item label="专业">
          <el-input v-model="user.major" />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="user.email" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showSettings = false">取消</el-button>
        <el-button type="primary" @click="showSettings = false; ElMessage.success('保存成功')">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.profile-page { display: flex; flex-direction: column; gap: 20px; max-width: 800px; }

.profile-card {
  background: #fff;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.profile-header { display: flex; gap: 24px; align-items: center; }
.profile-info h2 { font-size: 24px; color: #303133; margin-bottom: 6px; }
.school { font-size: 14px; color: #909399; margin-bottom: 10px; }
.profile-tags { display: flex; gap: 8px; margin-bottom: 8px; }
.email { font-size: 13px; color: #606266; display: flex; align-items: center; gap: 4px; }

.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }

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

.stat-value { font-size: 20px; font-weight: 700; color: #303133; }
.stat-label { font-size: 13px; color: #909399; margin-top: 2px; }

.settings-card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.settings-card h3 { font-size: 18px; color: #303133; margin-bottom: 16px; }

.setting-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
}

.setting-item:hover { background: #F5F7FA; }

.setting-icon {
  width: 40px;
  height: 40px;
  background: #ECF5FF;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.setting-label { font-size: 15px; color: #303133; font-weight: 500; }
.setting-desc { font-size: 12px; color: #909399; margin-top: 2px; }
.setting-arrow { margin-left: auto; color: #C0C4CC; }
</style>
