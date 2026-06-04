import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/login', name: 'Login', component: () => import('../views/Login.vue'), meta: { noLayout: true } },
  { path: '/', redirect: '/home' },
  { path: '/home', name: 'Home', component: () => import('../views/Home.vue') },
  { path: '/courses', name: 'Courses', component: () => import('../views/Courses.vue') },
  { path: '/courses/:id', name: 'CourseDetail', component: () => import('../views/CourseDetail.vue') },
  { path: '/ai', name: 'AI', component: () => import('../views/AI.vue') },
  { path: '/knowledge', name: 'Knowledge', component: () => import('../views/Knowledge.vue') },
  { path: '/knowledge/:id', name: 'KnowledgeDetail', component: () => import('../views/KnowledgeDetail.vue') },
  { path: '/quiz-dashboard/:courseId', name: 'QuizDashboard', component: () => import('../views/QuizDashboard.vue') },
  { path: '/quiz/:courseId', name: 'Quiz', component: () => import('../views/Quiz.vue') },
  { path: '/quiz-result/:quizId', name: 'QuizResult', component: () => import('../views/QuizResult.vue') },
  { path: '/quiz-success', name: 'QuizSuccess', component: () => import('../views/QuizSuccess.vue') },
  { path: '/wrong-questions', name: 'WrongQuestions', component: () => import('../views/WrongQuestions.vue') },
  { path: '/discussion', name: 'Discussion', component: () => import('../views/Discussion.vue') },
  { path: '/discussion/create', name: 'DiscussionCreate', component: () => import('../views/DiscussionCreate.vue') },
  { path: '/discussion/:id', name: 'DiscussionDetail', component: () => import('../views/DiscussionDetail.vue') },
  { path: '/profile', name: 'Profile', component: () => import('../views/Profile.vue') },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
