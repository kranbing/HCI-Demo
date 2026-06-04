export const userInfo = {
  name: '张同学',
  avatar: '',
  school: '北京大学',
  major: '计算机科学与技术',
  level: 'Lv.5 学习达人',
  points: 2560,
  email: 'zhangstudent@pku.edu.cn',
  totalHours: 36.5,
  totalCourses: 12,
  totalTasks: 48,
  streak: 18,
}

export const notifications = [
  { id: 1, title: '机器学习导论 - 新章节已发布', time: '10分钟前', read: false },
  { id: 2, title: '学术写作作业截止提醒', time: '1小时前', read: false },
  { id: 3, title: '高等数学测验成绩已出', time: '3小时前', read: true },
  { id: 4, title: '讨论区有人回复了你的帖子', time: '昨天', read: true },
]

// 与 userInfo.totalTasks(48) 对齐：已完成36 + 进行中8 + 未开始4 = 48
export const quizStats = {
  totalQuizzes: 28,
  avgScore: 78,
  highestScore: 98,
  completionRate: 75,
  // GitHub 风格做题热力图：15周 × 7天，0=无做题 1=少量 2=适中 3=较多 4=大量
  activityGrid: [
    [0,0,1,2,1,0,0], [0,1,2,3,2,1,0], [1,2,3,4,3,2,1],
    [0,1,3,4,3,1,0], [1,2,4,4,4,2,1], [0,2,3,4,3,2,0],
    [0,1,2,3,2,1,0], [1,3,4,4,3,2,1], [0,2,3,4,4,3,1],
    [1,2,4,4,3,2,0], [0,1,3,3,2,1,0], [0,2,3,4,3,2,1],
    [1,2,3,4,4,3,1], [0,1,2,3,3,2,0], [0,0,1,2,1,0,0],
  ],
  // 最近10次测验得分（折线图）
  scoreHistory: [
    { date: '03/01', score: 65 },
    { date: '03/08', score: 72 },
    { date: '03/15', score: 68 },
    { date: '03/22', score: 78 },
    { date: '03/29', score: 82 },
    { date: '04/05', score: 75 },
    { date: '04/12', score: 88 },
    { date: '04/19', score: 85 },
    { date: '04/26', score: 92 },
    { date: '05/03', score: 78 },
  ],
  // 任务完成分布（饼图）— 与 totalTasks=48 对齐
  taskBreakdown: [
    { name: '已完成', value: 36 },
    { name: '进行中', value: 8 },
    { name: '未开始', value: 4 },
  ],
  // 测验列表
  quizList: [
    { id: 1, title: '机器学习基础 - 第1章测验', date: '2026-05-03', score: 78, total: 10, status: '已完成' },
    { id: 2, title: '机器学习基础 - 第2章测验', date: '2026-05-10', score: 92, total: 10, status: '已完成' },
    { id: 3, title: '高等数学 - 微积分专题', date: '2026-05-15', score: 85, total: 10, status: '已完成' },
    { id: 4, title: '机器学习基础 - 第3章测验', date: '2026-05-20', score: 88, total: 10, status: '已完成' },
    { id: 5, title: '高等数学 - 线性代数专题', date: '2026-05-25', score: 75, total: 10, status: '已完成' },
    { id: 6, title: '机器学习基础 - 第4章测验', date: '2026-06-01', score: null, total: 10, status: '进行中' },
    { id: 7, title: '学术写作 - 论文结构测验', date: '2026-06-05', score: null, total: 10, status: '未开始' },
    { id: 8, title: '机器学习基础 - 期末综合', date: '2026-06-10', score: null, total: 20, status: '未开始' },
  ],
}
