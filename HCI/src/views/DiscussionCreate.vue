<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { courses } from '../mock/courses.js'
import { hotTopics } from '../mock/posts.js'

const router = useRouter()
const form = ref({ title: '', content: '', tags: [], course: '' })

const publish = () => {
  if (!form.value.title) { ElMessage.warning('请输入标题'); return }
  if (!form.value.content) { ElMessage.warning('请输入内容'); return }
  ElMessage.success('发布成功')
  router.push('/discussion/1')
}
</script>

<template>
  <div class="create-page">
    <el-breadcrumb separator="/">
      <el-breadcrumb-item @click="router.push('/discussion')" style="cursor:pointer">讨论区</el-breadcrumb-item>
      <el-breadcrumb-item>发布讨论</el-breadcrumb-item>
    </el-breadcrumb>

    <div class="create-body">
      <div class="card main-form">
        <h2>发布讨论</h2>
        <el-form label-position="top">
          <el-form-item label="标题">
            <el-input v-model="form.title" placeholder="请输入讨论标题" size="large" />
          </el-form-item>
          <el-form-item label="内容">
            <el-input v-model="form.content" type="textarea" :rows="8" placeholder="请输入讨论内容..." />
          </el-form-item>
          <el-form-item label="话题标签">
            <el-select v-model="form.tags" multiple placeholder="选择话题标签" style="width:100%">
              <el-option v-for="t in hotTopics" :key="t.name" :label="t.name" :value="t.name" />
            </el-select>
          </el-form-item>
          <el-form-item label="所属课程">
            <el-select v-model="form.course" placeholder="选择课程" style="width:100%" clearable>
              <el-option v-for="c in courses" :key="c.id" :label="c.name" :value="c.name" />
            </el-select>
          </el-form-item>
          <div class="form-actions">
            <el-button @click="router.push('/discussion')">取消</el-button>
            <el-button type="primary" @click="publish">发布讨论</el-button>
          </div>
        </el-form>
      </div>

      <div class="side-panel">
        <div class="card">
          <h3>发帖提示</h3>
          <ul class="tips">
            <li>标题简洁明了，概括讨论主题</li>
            <li>内容详细描述问题或分享经验</li>
            <li>选择合适的话题标签便于检索</li>
            <li>关联课程可以帮助更多同学看到</li>
          </ul>
        </div>
        <div class="card">
          <h3>热门话题</h3>
          <div class="hot-tags">
            <el-tag v-for="t in hotTopics" :key="t.name" effect="plain" style="cursor:pointer" @click="form.tags.includes(t.name) ? null : form.tags.push(t.name)">{{ t.name }}</el-tag>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.create-page { display: flex; flex-direction: column; gap: 20px; }

.create-body { display: grid; grid-template-columns: 1fr 280px; gap: 20px; margin-top: 8px; }

.card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.main-form h2 { font-size: 20px; color: #303133; margin-bottom: 24px; }

.form-actions { display: flex; gap: 12px; justify-content: flex-end; margin-top: 8px; }

.side-panel { display: flex; flex-direction: column; gap: 16px; }
.card h3 { font-size: 15px; color: #303133; margin-bottom: 12px; }

.tips { padding-left: 16px; }
.tips li { font-size: 13px; color: #606266; line-height: 2; }

.hot-tags { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
