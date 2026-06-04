<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const form = ref({ username: '', password: '' })

const handleLogin = () => {
  router.push('/home')
}

const handleGuest = () => {
  router.push('/home')
}
</script>

<template>
  <div class="login-page">
    <div class="login-left">
      <img src="/images/auth/login-bg.jpg" alt="" class="login-bg-img" />
      <div class="login-branding">
        <h1>智慧学伴</h1>
        <p>面向未来的AI辅助学习平台</p>
        <div class="features">
          <div class="feature-item"><el-icon><Check /></el-icon> 智能学习路径规划</div>
          <div class="feature-item"><el-icon><Check /></el-icon> AI实时答疑解惑</div>
          <div class="feature-item"><el-icon><Check /></el-icon> 知识图谱可视化</div>
          <div class="feature-item"><el-icon><Check /></el-icon> 个性化学习反馈</div>
        </div>
      </div>
    </div>
    <div class="login-right">
      <div class="login-card">
        <h2>欢迎登录</h2>
        <p class="subtitle">登录您的学习账号</p>
        <el-form @submit.prevent="handleLogin">
          <el-form-item>
            <el-input v-model="form.username" placeholder="请输入账号" prefix-icon="User" size="large" />
          </el-form-item>
          <el-form-item>
            <el-input v-model="form.password" type="password" placeholder="请输入密码" prefix-icon="Lock" size="large" show-password />
          </el-form-item>
          <el-button type="primary" size="large" style="width:100%" @click="handleLogin">登 录</el-button>
          <div class="login-links">
            <el-link type="primary" @click="handleGuest">游客演示</el-link>
            <el-link type="info">忘记密码？</el-link>
          </div>
          <div class="demo-hint">
            <el-text type="info" size="small">演示账号：student / 123456</el-text>
          </div>
        </el-form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  display: flex;
  min-height: 100vh;
}

.login-left {
  flex: 1;
  background: linear-gradient(135deg, #409EFF 0%, #66B1FF 50%, #3A8EE6 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px;
  position: relative;
  overflow: hidden;
}

.login-branding {
  color: #fff;
  text-align: center;
  position: relative;
  z-index: 2;
}

.login-bg-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.3;
  z-index: 1;
  pointer-events: none;
}

.login-branding h1 {
  font-size: 42px;
  margin: 16px 0 8px;
  font-weight: 700;
}

.login-branding p {
  font-size: 18px;
  opacity: 0.9;
  margin-bottom: 40px;
}

.features {
  text-align: left;
  display: inline-block;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  margin-bottom: 16px;
  opacity: 0.95;
}

.login-right {
  width: 520px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
}

.login-card {
  width: 380px;
}

.login-card h2 {
  font-size: 28px;
  color: #303133;
  margin-bottom: 8px;
}

.subtitle {
  color: #909399;
  margin-bottom: 32px;
}

.login-links {
  display: flex;
  justify-content: space-between;
  margin-top: 16px;
}

.demo-hint {
  text-align: center;
  margin-top: 24px;
  padding: 12px;
  background: #F5F7FA;
  border-radius: 8px;
}
</style>
