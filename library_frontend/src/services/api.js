import axios from 'axios'

const BASE_URL = 'http://127.0.0.1:8000/api'

const api = axios.create({ baseURL: BASE_URL })

api.interceptors.request.use(config => {
  const token = localStorage.getItem('access')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  res => res,
  async err => {
    if (err.response?.status === 401) {
      const refresh = localStorage.getItem('refresh')
      if (refresh) {
        try {
          const res = await axios.post(`${BASE_URL}/token/refresh/`, { refresh })
          localStorage.setItem('access', res.data.access)
          err.config.headers.Authorization = `Bearer ${res.data.access}`
          return api.request(err.config)
        } catch {
          localStorage.clear()
          window.location.href = '/login'
        }
      }
    }
    return Promise.reject(err)
  }
)

export const authAPI = {
  register: data => api.post('/register/', data),
  login: data => api.post('/login/', data),
  profile: () => api.get('/profile/'),
  getUsers: () => api.get('/users/'),
}

export const bookAPI = {
  getAll: params => api.get('/books/', { params }),
  getOne: id => api.get(`/books/${id}/`),
  create: data => api.post('/books/create/', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, data) => api.put(`/books/${id}/update/`, data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  delete: id => api.delete(`/books/${id}/delete/`),
  getCategories: () => api.get('/categories/'),
}

export const borrowAPI = {
  borrow: bookId => api.post('/borrow/', { book_id: bookId }),
  return: id => api.put(`/return/${id}/`),
  myBooks: () => api.get('/my-books/'),
  allBorrows: () => api.get('/all-borrows/'),
}

export default api
