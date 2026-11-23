import request from "./request";

// 业务函数层：一个接口一个函数，URL 只在这里出现
// 组件不拼 URL、不传 baseURL、不知道后端是谁

// GET /products —— 列表：params 支持 q / category / _page / _limit
export function getProducts(params = {}) {
  return request.get("/products", { params });
}

// GET /products/:id —— 详情
export function getProduct(id) {
  return request.get(`/products/${id}`);
}

// POST /products —— 新增：id 由 json-server 分配
export function createProduct(payload) {
  return request.post("/products", payload);
}

// PUT /products/:id —— 全量更新
// 注意 PUT 是整条替换，没传的字段会丢，所以 payload 必须拼全
export function updateProduct(id, payload) {
  return request.put(`/products/${id}`, payload);
}

// DELETE /products/:id —— 删除
export function deleteProduct(id) {
  return request.delete(`/products/${id}`);
}