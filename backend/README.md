# Todo List 后端 API

## 这是什么？
这是Todo List应用的**后端服务**，负责处理数据和业务逻辑。

## 安装依赖
```bash
cd backend
npm install
```

## 启动服务
```bash
npm start
# 或使用开发模式（自动重启）
npm run dev
```

服务将运行在: http://localhost:5000

## API接口文档

### 1. 获取所有待办事项
- **GET** `/api/todos`
- 返回所有待办事项列表

### 2. 获取单个待办事项
- **GET** `/api/todos/:id`
- 返回指定ID的待办事项

### 3. 创建待办事项
- **POST** `/api/todos`
- 请求体: `{ "title": "待办事项标题" }`

### 4. 更新待办事项
- **PUT** `/api/todos/:id`
- 请求体: `{ "title": "新标题", "completed": true }`

### 5. 删除待办事项
- **DELETE** `/api/todos/:id`

### 6. 健康检查
- **GET** `/api/health`
- 检查服务是否正常运行
