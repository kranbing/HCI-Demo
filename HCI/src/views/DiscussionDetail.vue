<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { posts, comments as allComments, hotTopics } from '../mock/posts.js'

const route = useRoute()
const router = useRouter()
const post = computed(() => posts.find(p => p.id === Number(route.params.id)) || posts[0])
const commentList = ref([...allComments.filter(c => c.postId === post.value.id)])
const newComment = ref('')
const replyingTo = ref(null)
const replyText = ref('')
const liked = ref(false)
const collected = ref(false)

const submitComment = () => {
  if (!newComment.value.trim()) return
  commentList.value.push({
    id: Date.now(),
    postId: post.value.id,
    author: '张同学',
    avatar: '',
    content: newComment.value,
    createdAt: new Date().toLocaleString(),
    likes: 0,
  })
  newComment.value = ''
  ElMessage.success('评论成功')
}

const submitReply = (commentId) => {
  if (!replyText.value.trim()) return
  commentList.value.push({
    id: Date.now(),
    postId: post.value.id,
    author: '张同学',
    avatar: '',
    content: `@${commentList.value.find(c => c.id === commentId)?.author} ${replyText.value}`,
    createdAt: new Date().toLocaleString(),
    likes: 0,
  })
  replyText.value = ''
  replyingTo.value = null
}
</script>

<template>
  <div class="detail-page">
    <el-breadcrumb separator="/">
      <el-breadcrumb-item @click="router.push('/discussion')" style="cursor:pointer">讨论区</el-breadcrumb-item>
      <el-breadcrumb-item>讨论详情</el-breadcrumb-item>
    </el-breadcrumb>

    <div class="detail-body">
      <div class="detail-main">
        <div class="card">
          <h1>{{ post.title }}</h1>
          <div class="post-meta">
            <el-avatar :size="36" style="background:#409EFF">{{ post.author[0] }}</el-avatar>
            <div>
              <span class="author">{{ post.author }}</span>
              <span class="time">{{ post.createdAt }}</span>
            </div>
          </div>
          <div class="post-content">{{ post.content }}</div>
          <div class="post-tags">
            <el-tag v-for="t in post.tags" :key="t" type="primary" effect="plain">{{ t }}</el-tag>
          </div>
          <div class="post-actions">
            <el-button :type="liked ? 'primary' : 'default'" @click="liked = !liked">
              <el-icon><Pointer /></el-icon> {{ post.likes + (liked ? 1 : 0) }}
            </el-button>
            <el-button :type="collected ? 'warning' : 'default'" @click="collected = !collected">
              <el-icon><Star /></el-icon> 收藏
            </el-button>
            <el-button><el-icon><ChatLineSquare /></el-icon> {{ commentList.length }} 评论</el-button>
          </div>
        </div>

        <div class="card comment-section">
          <h3>评论 ({{ commentList.length }})</h3>
          <div class="comment-input">
            <el-input v-model="newComment" type="textarea" :rows="3" placeholder="发表你的评论..." />
            <el-button type="primary" style="margin-top:10px" @click="submitComment">发表评论</el-button>
          </div>

          <div class="comment-list">
            <div v-for="c in commentList" :key="c.id" class="comment-item">
              <el-avatar :size="36" style="background:#67C23A">{{ c.author[0] }}</el-avatar>
              <div class="comment-body">
                <div class="comment-header">
                  <span class="comment-author">{{ c.author }}</span>
                  <span class="comment-time">{{ c.createdAt }}</span>
                </div>
                <p class="comment-text">{{ c.content }}</p>
                <div class="comment-actions">
                  <span><el-icon><Pointer /></el-icon> {{ c.likes }}</span>
                  <span @click="replyingTo = c.id" style="cursor:pointer"><el-icon><ChatLineSquare /></el-icon> 回复</span>
                </div>
                <div v-if="replyingTo === c.id" class="reply-input">
                  <el-input v-model="replyText" :placeholder="`回复 ${c.author}...`" size="small" />
                  <el-button size="small" type="primary" @click="submitReply(c.id)">发送</el-button>
                  <el-button size="small" text @click="replyingTo = null">取消</el-button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="detail-side">
        <div class="card">
          <h3>相关热门话题</h3>
          <div class="hot-tags">
            <el-tag v-for="t in hotTopics" :key="t.name" effect="plain" style="cursor:pointer">{{ t.name }}</el-tag>
          </div>
        </div>
        <div class="card ai-card" @click="router.push('/ai')">
          <el-icon :size="32" color="#409EFF"><ChatDotRound /></el-icon>
          <h3>AI学习助手</h3>
          <p>有问题？AI助手随时解答</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.detail-page { display: flex; flex-direction: column; gap: 16px; }

.detail-body { display: grid; grid-template-columns: 1fr 280px; gap: 20px; margin-top: 8px; }

.card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.detail-main { display: flex; flex-direction: column; gap: 16px; }

.detail-main h1 { font-size: 22px; color: #303133; margin-bottom: 16px; }

.post-meta { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; }
.author { font-size: 15px; font-weight: 500; color: #303133; display: block; }
.time { font-size: 13px; color: #909399; }

.post-content { font-size: 15px; color: #606266; line-height: 1.8; margin-bottom: 16px; }
.post-tags { display: flex; gap: 8px; margin-bottom: 16px; }

.post-actions { display: flex; gap: 10px; padding-top: 16px; border-top: 1px solid #F2F6FC; }

.comment-section h3 { font-size: 16px; color: #303133; margin-bottom: 16px; }

.comment-input { margin-bottom: 24px; }

.comment-list { display: flex; flex-direction: column; gap: 16px; }

.comment-item { display: flex; gap: 12px; }
.comment-body { flex: 1; }
.comment-header { display: flex; gap: 12px; align-items: center; margin-bottom: 6px; }
.comment-author { font-size: 14px; font-weight: 500; color: #303133; }
.comment-time { font-size: 12px; color: #C0C4CC; }
.comment-text { font-size: 14px; color: #606266; line-height: 1.6; margin-bottom: 8px; }
.comment-actions { display: flex; gap: 16px; font-size: 13px; color: #909399; }
.comment-actions span { display: flex; align-items: center; gap: 4px; }

.reply-input { display: flex; gap: 8px; margin-top: 10px; }

.detail-side { display: flex; flex-direction: column; gap: 16px; }
.detail-side .card h3 { font-size: 15px; color: #303133; margin-bottom: 12px; }
.hot-tags { display: flex; flex-wrap: wrap; gap: 8px; }

.ai-card { text-align: center; cursor: pointer; transition: box-shadow 0.2s; }
.ai-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
.ai-card p { font-size: 13px; color: #909399; margin-top: 8px; }
</style>
