import api from './client'

export const getStudents = ({ page = 1, pageSize = 10, search = '' } = {}) => {
  const skip = (page - 1) * pageSize
  const url = search ? '/users/search' : '/users'
  const params = search ? { q: search, limit: pageSize, skip } : { limit: pageSize, skip }
  return api.get(url, { params }).then((r) => r.data)
}