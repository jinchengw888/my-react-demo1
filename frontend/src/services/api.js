// API配置
const API_BASE_URL = 'http://localhost:5000/api';

// 通用请求处理函数
async function request(url, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || '请求失败');
    }

    return data.data;
  } catch (error) {
    console.error('API请求错误:', error);
    throw error;
  }
}

// 获取所有待办事项
export async function getTodos() {
  return request('/todos');
}

// 获取单个待办事项
export async function getTodo(id) {
  return request(`/todos/${id}`);
}

// 创建待办事项
export async function createTodo(title) {
  return request('/todos', {
    method: 'POST',
    body: JSON.stringify({ title }),
  });
}

// 更新待办事项
export async function updateTodo(id, updates) {
  return request(`/todos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

// 删除待办事项
export async function deleteTodo(id) {
  return request(`/todos/${id}`, {
    method: 'DELETE',
  });
}
