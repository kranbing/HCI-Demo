<script setup>
import { ref, nextTick } from 'vue'
import { chatHistory, recommendedQuestions, getAIResponse } from '../mock/ai.js'

const activeChat = ref(0)
const inputText = ref('')
const chatMessages = ref([
  { role: 'ai', content: '你好！我是你的AI学习助手。有什么学习上的问题，随时可以问我。我可以帮你解释概念、推导公式、分析题目。' },
])
const chatContainer = ref(null)
const isTyping = ref(false)

const selectChat = (id) => {
  activeChat.value = id
  chatMessages.value = [
    { role: 'ai', content: '你好！我是你的AI学习助手。有什么学习上的问题，随时可以问我。' },
  ]
}

const newChat = () => {
  activeChat.value = 0
  chatMessages.value = [
    { role: 'ai', content: '你好！我是你的AI学习助手。有什么学习上的问题，随时可以问我。' },
  ]
  inputText.value = ''
}

const sendMessage = () => {
  const text = inputText.value.trim()
  if (!text) return

  chatMessages.value.push({ role: 'user', content: text })
  inputText.value = ''
  isTyping.value = true

  nextTick(() => {
    if (chatContainer.value) chatContainer.value.scrollTop = chatContainer.value.scrollHeight
  })

  setTimeout(() => {
    const resp = getAIResponse(text)
    chatMessages.value.push({ role: 'ai', content: resp.answer, related: resp.relatedKnowledge, practice: resp.recommendedPractice })
    isTyping.value = false
    nextTick(() => {
      if (chatContainer.value) chatContainer.value.scrollTop = chatContainer.value.scrollHeight
    })
  }, 800)
}

const askQuestion = (q) => {
  inputText.value = q
  sendMessage()
}
</script>

<template>
  <div class="ai-page">
    <div class="chat-list">
      <div class="list-header">
        <h3>最近对话</h3>
        <el-button size="small" type="primary" text @click="newChat">新建对话</el-button>
      </div>
      <div
        v-for="c in chatHistory"
        :key="c.id"
        class="chat-item"
        :class="{ active: activeChat === c.id }"
        @click="selectChat(c.id)"
      >
        <el-icon :size="18"><ChatDotRound /></el-icon>
        <div class="chat-item-info">
          <div class="chat-item-title">{{ c.title }}</div>
          <div class="chat-item-time">{{ c.time }}</div>
        </div>
      </div>
    </div>

    <div class="chat-main">
      <div class="chat-header">
        <el-icon :size="24" color="#409EFF"><ChatDotRound /></el-icon>
        <div>
          <h3>AI学习伙伴</h3>
          <p>你的学习助手，随时答疑</p>
        </div>
      </div>
      <div ref="chatContainer" class="chat-body">
        <div v-for="(msg, i) in chatMessages" :key="i" class="message" :class="msg.role">
          <div v-if="msg.role === 'ai'" class="avatar ai-avatar">
            <el-icon :size="20" color="#409EFF"><ChatDotRound /></el-icon>
          </div>
          <div class="bubble">
            <div class="bubble-content" v-html="msg.content.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')"></div>
            <div v-if="msg.related" class="related-tags">
              <span class="related-label">相关知识点：</span>
              <el-tag v-for="r in msg.related" :key="r" size="small" type="primary" effect="plain">{{ r }}</el-tag>
            </div>
            <div v-if="msg.practice" class="practice-list">
              <span class="related-label">推荐练习：</span>
              <el-tag v-for="p in msg.practice" :key="p" size="small" type="success" effect="plain">{{ p }}</el-tag>
            </div>
          </div>
          <div v-if="msg.role === 'user'" class="avatar user-avatar">
            <el-icon :size="20" color="#fff"><User /></el-icon>
          </div>
        </div>
        <div v-if="isTyping" class="message ai">
          <div class="avatar ai-avatar"><el-icon :size="20" color="#409EFF"><ChatDotRound /></el-icon></div>
          <div class="bubble typing">正在思考中...</div>
        </div>
      </div>
      <div class="chat-input">
        <el-input
          v-model="inputText"
          placeholder="什么是机器学习？"
          size="large"
          @keyup.enter="sendMessage"
        >
          <template #append>
            <el-button type="primary" @click="sendMessage">
              <el-icon><Promotion /></el-icon>
            </el-button>
          </template>
        </el-input>
      </div>
    </div>

    <div class="recommend-panel">
      <h3>推荐问题</h3>
      <div
        v-for="q in recommendedQuestions"
        :key="q"
        class="recommend-item"
        @click="askQuestion(q)"
      >
        <el-icon :size="14" color="#409EFF"><ChatDotRound /></el-icon>
        <span>{{ q }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ai-page {
  display: grid;
  grid-template-columns: 220px 1fr 260px;
  gap: 16px;
  height: calc(100vh - 112px);
}

.chat-list {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
  overflow-y: auto;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.list-header h3 { font-size: 15px; color: #303133; }

.chat-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  margin-bottom: 4px;
}

.chat-item:hover { background: #F5F7FA; }
.chat-item.active { background: #ECF5FF; }
.chat-item-title { font-size: 13px; color: #303133; }
.chat-item-time { font-size: 11px; color: #C0C4CC; margin-top: 2px; }

.chat-main {
  background: #fff;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.chat-header {
  padding: 16px 20px;
  border-bottom: 1px solid #F2F6FC;
  display: flex;
  align-items: center;
  gap: 12px;
}

.chat-header h3 { font-size: 16px; color: #303133; }
.chat-header p { font-size: 12px; color: #909399; }

.chat-body {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.message {
  display: flex;
  gap: 10px;
  max-width: 80%;
}

.message.user {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ai-avatar { background: #ECF5FF; }
.user-avatar { background: #409EFF; }

.bubble {
  background: #F5F7FA;
  border-radius: 12px;
  padding: 12px 16px;
  font-size: 14px;
  line-height: 1.7;
  color: #303133;
}

.message.user .bubble { background: #409EFF; color: #fff; }

.typing { color: #909399; }

.related-tags, .practice-list {
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}

.related-label { font-size: 12px; color: #909399; margin-right: 4px; }

.chat-input {
  padding: 16px 20px;
  border-top: 1px solid #F2F6FC;
}

.recommend-panel {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
  overflow-y: auto;
}

.recommend-panel h3 { font-size: 15px; color: #303133; margin-bottom: 12px; }

.recommend-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  color: #606266;
  transition: all 0.2s;
  margin-bottom: 4px;
  line-height: 1.5;
}

.recommend-item:hover { background: #ECF5FF; color: #409EFF; }
</style>
