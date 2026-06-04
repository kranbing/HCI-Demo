<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { posts, hotTopics } from '../mock/posts.js'

const router = useRouter()
const activeFilter = ref('latest')
const postList = ref([...posts])

const filters = [
  { key: 'latest', label: '最新' },
  { key: 'hot', label: '热门' },
  { key: 'mine', label: '我的关注' },
]

const filteredPosts = computed(() => {
  let list = [...postList.value]
  if (activeFilter.value === 'hot') list.sort((a, b) => b.likes - a.likes)
  return list
})

const toggleLike = (post) => {
  if (post.liked) { post.likes--; post.liked = false }
  else { post.likes++; post.liked = true }
}
</script>

<template>
  <div class="discussion-page">
    <div class="disc-main">
      <div class="page-header">
        <h2>讨论区</h2>
        <el-button type="primary" icon="EditPen" @click="router.push('/discussion/create')">发布讨论</el-button>
      </div>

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

      <div class="post-list">
        <div v-for="p in filteredPosts" :key="p.id" class="post-card" @click="router.push(`/discussion/${p.id}`)">
          <div class="post-avatar">
            <el-avatar :size="40" style="background:#409EFF">{{ p.author[0] }}</el-avatar>
          </div>
          <div class="post-body">
            <h3>{{ p.title }}</h3>
            <p class="post-excerpt">{{ p.content.substring(0, 80) }}...</p>
            <div class="post-meta">
              <span class="post-author">{{ p.author }}</span>
              <span class="post-time">{{ p.createdAt }}</span>
              <div class="post-tags">
                <el-tag v-for="t in p.tags" :key="t" size="small" type="info" effect="plain">{{ t }}</el-tag>
              </div>
              <div class="post-stats">
                <span @click.stop="toggleLike(p)" :class="{ liked: p.liked }">
                  <el-icon><Pointer /></el-icon> {{ p.likes }}
                </span>
                <span><el-icon><ChatLineSquare /></el-icon> {{ p.comments }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="disc-side">
      <div class="card">
        <h3>热门话题</h3>
        <div class="topic-list">
          <div v-for="t in hotTopics" :key="t.name" class="topic-item">
            <el-tag effect="plain">{{ t.name }}</el-tag>
            <span class="topic-count">{{ t.count }}篇</span>
          </div>
        </div>
      </div>
      <div class="card ai-card" @click="router.push('/ai')">
        <el-icon :size="32" color="#409EFF"><ChatDotRound /></el-icon>
        <h3>AI学习助手</h3>
        <p>有问题？AI助手随时解答</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.discussion-page { display: grid; grid-template-columns: 1fr 280px; gap: 20px; }

.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.page-header h2 { font-size: 22px; color: #303133; }

.filter-tabs { display: flex; gap: 8px; margin-bottom: 20px; }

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

.filter-tab.active { background: #409EFF; color: #fff; border-color: #409EFF; }

.post-list { display: flex; flex-direction: column; gap: 12px; }

.post-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  gap: 16px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
  cursor: pointer;
  transition: box-shadow 0.2s;
}

.post-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }

.post-body { flex: 1; }
.post-body h3 { font-size: 16px; color: #303133; margin-bottom: 8px; }
.post-excerpt { font-size: 13px; color: #909399; line-height: 1.6; margin-bottom: 12px; }

.post-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 13px;
  color: #909399;
}

.post-tags { display: flex; gap: 6px; }

.post-stats {
  display: flex;
  gap: 16px;
  margin-left: auto;
}

.post-stats span {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  transition: color 0.2s;
}

.post-stats span:hover { color: #409EFF; }
.post-stats .liked { color: #F56C6C; }

.disc-side { display: flex; flex-direction: column; gap: 16px; }

.card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.card h3 { font-size: 16px; color: #303133; margin-bottom: 12px; }

.topic-list { display: flex; flex-direction: column; gap: 10px; }
.topic-item { display: flex; justify-content: space-between; align-items: center; }
.topic-count { font-size: 12px; color: #C0C4CC; }

.ai-card {
  text-align: center;
  cursor: pointer;
  transition: box-shadow 0.2s;
}

.ai-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
.ai-card p { font-size: 13px; color: #909399; margin-top: 8px; }
</style>
