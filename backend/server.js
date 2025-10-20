const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// 中间件
app.use(cors()); // 允许跨域请求
app.use(express.json()); // 解析JSON请求体

// 内存数据库（简单演示，实际项目应使用真实数据库）
let todos = [
  { id: 1, title: '学习前端开发', completed: false, createdAt: new Date() },
  { id: 2, title: '学习后端开发', completed: false, createdAt: new Date() },
  { id: 3, title: '完成Todo项目', completed: false, createdAt: new Date() }
];

let nextId = 4;

// API路由

// 获取所有待办事项
app.get('/api/todos', (req, res) => {
  res.json({
    success: true,
    data: todos
  });
});

// 获取单个待办事项
app.get('/api/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) {
    return res.status(404).json({
      success: false,
      message: '待办事项不存在'
    });
  }
  res.json({
    success: true,
    data: todo
  });
});

// 创建新待办事项
app.post('/api/todos', (req, res) => {
  const { title } = req.body;
  
  if (!title || title.trim() === '') {
    return res.status(400).json({
      success: false,
      message: '标题不能为空'
    });
  }

  const newTodo = {
    id: nextId++,
    title: title.trim(),
    completed: false,
    createdAt: new Date()
  };

  todos.push(newTodo);
  
  res.status(201).json({
    success: true,
    data: newTodo
  });
});

// 更新待办事项
app.put('/api/todos/:id', (req, res) => {
  const { title, completed } = req.body;
  const todoIndex = todos.findIndex(t => t.id === parseInt(req.params.id));

  if (todoIndex === -1) {
    return res.status(404).json({
      success: false,
      message: '待办事项不存在'
    });
  }

  if (title !== undefined) {
    todos[todoIndex].title = title.trim();
  }
  if (completed !== undefined) {
    todos[todoIndex].completed = completed;
  }

  res.json({
    success: true,
    data: todos[todoIndex]
  });
});

// 删除待办事项
app.delete('/api/todos/:id', (req, res) => {
  const todoIndex = todos.findIndex(t => t.id === parseInt(req.params.id));

  if (todoIndex === -1) {
    return res.status(404).json({
      success: false,
      message: '待办事项不存在'
    });
  }

  const deletedTodo = todos.splice(todoIndex, 1)[0];
  
  res.json({
    success: true,
    data: deletedTodo
  });
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: '后端服务运行正常',
    timestamp: new Date()
  });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 后端服务器运行在 http://localhost:${PORT}`);
  console.log(`📝 API端点: http://localhost:${PORT}/api/todos`);
});
