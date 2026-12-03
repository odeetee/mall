// src/api/database.js（新增）
import axios from 'axios'

// 复用第 10 周已有的 /api 代理；不碰 api/request.js（它带 token 拦截器）
const http = axios.create({ baseURL: '/api', timeout: 5000 })

export const getDbMeta = () => http.get('/_meta').then(res => res.data)
export const getProductsFromDb = (params) => http.get('/products', { params }).then(res => res.data)

export const patchProductInDb = (id, data) => http.patch('/products/' + id, data).then(res => res.data)