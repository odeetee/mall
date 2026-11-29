import request from "./request";

// 开发期模拟登录
// json-server 只有 CRUD，没有认证接口，所以用查询 users 代替 POST /login
// 真实项目这里应该换成：
// return request.post('/auth/login', { username, password })
// 后端返回 JWT，前端存起来，之后每个请求由 request.js 自动带上

// ⚠️ 工程规范：明文密码只能出现在开发期的 db.json 里做演示，
// 真实系统的密码必须加盐哈希存后端，绝不能返回给前端比对。

export async function login({ username, password }) {
  const where = JSON.stringify({
    username: { eq: username },
    password: { eq: password },
  });

  const users = await request.get("/users", {
    params: { _where: where },
  });

  if (!Array.isArray(users) || users.length === 0) {
    // 这是「业务错误」，不是 HTTP 错误，不会经过响应拦截器
    throw new Error("用户名或密码错误");
  }

  const user = users[0];
  return {
    token: "mock-token-" + user.id,
    username: user.username,
    nickname: user.nickname,
    role: user.role,
  };
}

export function logout() {
  // 键名必须和 router 守卫、request.js 拦截器完全一致
  localStorage.removeItem("token");
}