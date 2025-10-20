# Todo List 前端

## 这是什么？
这是Todo List应用的**前端界面**，负责用户交互和页面展示。

## 技术栈
- **React** - UI框架
- **Vite** - 构建工具
- **CSS** - 样式

## 安装依赖
```bash
cd frontend
npm install
```

## 启动开发服务器
```bash
npm run dev
```

应用将运行在: http://localhost:3000

## 构建生产版本
```bash
npm run build
```

## 项目结构
```
frontend/
├── src/
│   ├── components/      # React组件
│   │   ├── TodoList.jsx    # 待办列表组件
│   │   ├── TodoItem.jsx    # 单个待办项组件
│   │   └── TodoForm.jsx    # 添加表单组件
│   ├── services/        # API服务
│   │   └── api.js          # 后端API调用
│   ├── App.jsx          # 主应用组件
│   └── main.jsx         # 入口文件
├── index.html           # HTML模板
└── package.json         # 依赖配置
```
