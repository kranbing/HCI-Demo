export const knowledgeGraphs = {
  '机器学习基础': {
    center: '机器学习',
    nodes: [
      { id: 'ml', label: '机器学习', x: 400, y: 250 },
      { id: 'sl', label: '监督学习', x: 200, y: 100 },
      { id: 'ul', label: '无监督学习', x: 600, y: 100 },
      { id: 'fe', label: '特征工程', x: 150, y: 350 },
      { id: 'me', label: '模型评估', x: 650, y: 350 },
      { id: 'nn', label: '神经网络', x: 400, y: 420 },
      { id: 'cl', label: '聚类算法', x: 700, y: 250 },
      { id: 'dr', label: '降维方法', x: 100, y: 220 },
    ],
    edges: [
      { from: 'ml', to: 'sl' },
      { from: 'ml', to: 'ul' },
      { from: 'ml', to: 'fe' },
      { from: 'ml', to: 'me' },
      { from: 'ml', to: 'nn' },
      { from: 'ul', to: 'cl' },
      { from: 'fe', to: 'dr' },
    ],
  },
  '高等数学': {
    center: '高等数学',
    nodes: [
      { id: 'am', label: '高等数学', x: 400, y: 250 },
      { id: 'ca', label: '微积分', x: 200, y: 100 },
      { id: 'la', label: '线性代数', x: 600, y: 100 },
      { id: 'ps', label: '概率统计', x: 200, y: 400 },
      { id: 'de', label: '微分方程', x: 600, y: 400 },
      { id: 'se', label: '级数', x: 400, y: 420 },
    ],
    edges: [
      { from: 'am', to: 'ca' },
      { from: 'am', to: 'la' },
      { from: 'am', to: 'ps' },
      { from: 'am', to: 'de' },
      { from: 'am', to: 'se' },
    ],
  },
}

export const knowledgeDetails = {
  '监督学习': {
    title: '监督学习',
    description: '监督学习是机器学习中的一种学习方式，通过已知标签的训练数据来学习输入到输出的映射关系。常见的监督学习任务包括分类和回归。',
    coreConcepts: ['分类', '回归', '训练集', '测试集', '标签', '特征'],
    relatedResources: [
      { name: '监督学习入门视频', type: 'video' },
      { name: '监督学习基础讲义', type: 'document' },
    ],
    children: [
      { id: 'lr', label: '线性回归', x: 200, y: 80 },
      { id: 'dt', label: '决策树', x: 400, y: 50 },
      { id: 'svm', label: '支持向量机', x: 600, y: 80 },
      { id: 'me2', label: '模型评估', x: 200, y: 400 },
      { id: 'cl2', label: '分类任务', x: 400, y: 420 },
      { id: 'rg', label: '回归任务', x: 600, y: 400 },
    ],
    childEdges: [
      { from: 'sl', to: 'lr' },
      { from: 'sl', to: 'dt' },
      { from: 'sl', to: 'svm' },
      { from: 'sl', to: 'me2' },
      { from: 'sl', to: 'cl2' },
      { from: 'sl', to: 'rg' },
    ],
  },
  '无监督学习': {
    title: '无监督学习',
    description: '无监督学习是一种机器学习方法，它不需要标签数据，而是通过发现数据中的模式和结构来进行学习。常见的无监督学习任务包括聚类、降维和关联规则挖掘。',
    coreConcepts: ['聚类', '降维', '关联规则', '密度估计'],
    relatedResources: [
      { name: '无监督学习入门视频', type: 'video' },
      { name: '聚类算法详解讲义', type: 'document' },
    ],
    children: [],
    childEdges: [],
  },
  '特征工程': {
    title: '特征工程',
    description: '特征工程是利用数据领域的相关知识来创建、选择和转换特征，使机器学习算法能够更好地工作的过程。它是机器学习流程中非常关键的一步。',
    coreConcepts: ['特征选择', '特征提取', '特征缩放', '编码', '缺失值处理'],
    relatedResources: [
      { name: '特征工程实践指南', type: 'video' },
      { name: '特征工程代码模板', type: 'document' },
    ],
    children: [],
    childEdges: [],
  },
  '模型评估': {
    title: '模型评估',
    description: '模型评估是使用各种指标和方法来衡量机器学习模型性能的过程。常用的评估方法包括交叉验证、混淆矩阵、ROC曲线等。',
    coreConcepts: ['准确率', '精确率', '召回率', 'F1分数', 'AUC-ROC', '交叉验证'],
    relatedResources: [
      { name: '模型评估指标详解', type: 'video' },
      { name: '评估方法实践讲义', type: 'document' },
    ],
    children: [],
    childEdges: [],
  },
  '神经网络': {
    title: '神经网络',
    description: '神经网络是一种模仿生物神经网络结构和功能的计算模型，由大量的节点（神经元）相互连接构成。深度学习就是基于深层神经网络的机器学习方法。',
    coreConcepts: ['感知机', '反向传播', '激活函数', '损失函数', '优化器'],
    relatedResources: [
      { name: '神经网络从零实现', type: 'video' },
      { name: '深度学习入门讲义', type: 'document' },
    ],
    children: [],
    childEdges: [],
  },
}
