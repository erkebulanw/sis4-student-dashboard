import api from './client'

// Общая статистика для Dashboard: три запроса параллельно
export async function getOverview() {
  const [users, todos, posts] = await Promise.all([
    api.get('/users', { params: { limit: 1 } }),
    api.get('/todos', { params: { limit: 0 } }),
    api.get('/posts', { params: { limit: 1 } }),
  ])
  const allTodos = todos.data.todos
  return {
    students: users.data.total,
    assignments: todos.data.total,
    done: allTodos.filter((t) => t.completed).length,
    announcements: posts.data.total,
  }
}

export const getAssignments = (limit = 30) =>
  api.get('/todos', { params: { limit } }).then((r) => r.data)

export const getAnnouncements = (limit = 9) =>
  api.get('/posts', { params: { limit } }).then((r) => r.data)