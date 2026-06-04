<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { courses } from '../mock/courses.js'

const route = useRoute()
const router = useRouter()
const course = computed(() => courses.find(c => c.id === Number(route.params.id)) || courses[0])
const activeChapter = ref(0)

const chapterContent = computed(() => {
  const contents = [
    { title: '机器学习概述', desc: '本章介绍机器学习的基本概念、发展历程和主要分类。了解什么是机器学习，以及它在人工智能中的地位。', keyPoints: ['机器学习定义', '监督学习vs无监督学习', '应用场景'] },
    { title: '监督学习', desc: '深入学习监督学习的核心算法，包括线性回归、逻辑回归、决策树等经典模型。', keyPoints: ['线性回归', '逻辑回归', '决策树', 'SVM'] },
    { title: '无监督学习', desc: '探索无监督学习方法，包括聚类算法、降维技术和关联规则挖掘。', keyPoints: ['K-Means', 'PCA降维', '层次聚类'] },
    { title: '模型评估', desc: '学习如何评估机器学习模型的性能，掌握各种评估指标和验证方法。', keyPoints: ['交叉验证', '混淆矩阵', 'ROC曲线', 'AUC'] },
    { title: '神经网络基础', desc: '了解神经网络的基本结构和工作原理，为深度学习打下基础。', keyPoints: ['感知机', '反向传播', '激活函数', '梯度下降'] },
  ]
  return contents[activeChapter.value] || contents[0]
})
</script>

<template>
  <div class="detail-page">
    <div class="course-header-card">
      <div class="header-info">
        <h2>{{ course.name }}</h2>
        <div class="meta">
          <span><el-icon><User /></el-icon> {{ course.teacher }}</span>
          <span><el-icon><TrendCharts /></el-icon> 进度 {{ course.progress }}%</span>
          <el-tag :type="course.status === '已完成' ? 'success' : 'primary'" size="small">{{ course.status }}</el-tag>
        </div>
        <div class="header-btns">
          <el-button type="primary" @click="router.push(`/quiz/${course.id}`)">继续学习</el-button>
          <el-button @click="router.push(`/quiz/${course.id}`)">进入测验</el-button>
          <el-button @click="router.push('/knowledge')">查看知识图谱</el-button>
        </div>
      </div>
      <el-progress :percentage="course.progress" :stroke-width="10" style="width:200px" />
    </div>

    <div class="detail-body">
      <div class="chapter-list">
        <h3>课程目录</h3>
        <div
          v-for="(ch, i) in course.chapters"
          :key="ch.id"
          class="chapter-item"
          :class="{ active: activeChapter === i }"
          @click="activeChapter = i"
        >
          <el-icon :size="18" :color="ch.completed ? '#67C23A' : '#C0C4CC'">
            <component :is="ch.completed ? 'CircleCheckFilled' : 'VideoPlay'" />
          </el-icon>
          <div class="ch-info">
            <div class="ch-title">{{ ch.title }}</div>
            <div class="ch-meta">{{ ch.duration }}{{ ch.completed ? ' · 已完成' : '' }}</div>
          </div>
        </div>
      </div>
      <div class="content-area">
        <div class="video-placeholder">
          <img src="/images/features/video-thumb.jpg" alt="课程视频" class="video-thumb-img" />
          <div class="video-overlay">
            <el-icon :size="48" color="#fff"><VideoPlay /></el-icon>
            <p>点击播放视频</p>
          </div>
        </div>
        <div class="content-card">
          <h3>{{ chapterContent.title }}</h3>
          <p>{{ chapterContent.desc }}</p>
          <div class="key-points">
            <h4>本节知识点</h4>
            <div class="tags">
              <el-tag v-for="kp in chapterContent.keyPoints" :key="kp" type="primary" effect="plain">{{ kp }}</el-tag>
            </div>
          </div>
          <div class="content-actions">
            <el-button type="primary" @click="router.push(`/quiz/${course.id}`)">开始测验</el-button>
            <el-button @click="router.push('/knowledge')">查看知识图谱</el-button>
            <el-button>加入学习计划</el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.detail-page { display: flex; flex-direction: column; gap: 20px; }

.course-header-card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.header-info h2 { font-size: 22px; color: #303133; margin-bottom: 10px; }
.meta { display: flex; gap: 20px; align-items: center; font-size: 14px; color: #606266; margin-bottom: 16px; }
.meta span { display: flex; align-items: center; gap: 4px; }
.header-btns { display: flex; gap: 10px; }

.detail-body { display: grid; grid-template-columns: 260px 1fr; gap: 20px; }

.chapter-list {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.chapter-list h3 { font-size: 16px; color: #303133; margin-bottom: 12px; }

.chapter-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  margin-bottom: 4px;
}

.chapter-item:hover { background: #F5F7FA; }
.chapter-item.active { background: #ECF5FF; }
.ch-title { font-size: 14px; color: #303133; font-weight: 500; }
.ch-meta { font-size: 12px; color: #909399; margin-top: 2px; }

.content-area { display: flex; flex-direction: column; gap: 16px; }

.video-placeholder {
  background: #1a1a2e;
  border-radius: 12px;
  height: 320px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  cursor: pointer;
  color: #fff;
  position: relative;
  overflow: hidden;
}

.video-thumb-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.6;
}

.video-overlay {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.video-placeholder p { font-size: 14px; opacity: 0.8; }

.content-card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.content-card h3 { font-size: 18px; color: #303133; margin-bottom: 12px; }
.content-card p { font-size: 14px; color: #606266; line-height: 1.8; margin-bottom: 20px; }

.key-points h4 { font-size: 15px; color: #303133; margin-bottom: 10px; }
.tags { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }

.content-actions { display: flex; gap: 10px; }
</style>
