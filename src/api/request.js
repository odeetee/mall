import axios from "axios";
import { ElMessage } from "element-plus";

const request = axios.create({
  baseURL: "/api", // 配合 vite.config.js 的 server.proxy
  timeout: 8000,
});

// 请求拦截器：统一带上登录凭证
request.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 响应拦截器：统一「剥壳」+ 统一报错
request.interceptors.response.use(
  (resp) => resp.data,
  (err) => {
    const status = err.response?.status;
    const serverMsg = err.response?.data?.message;
    const msg =
      serverMsg ||
      (status
        ? `请求失败（HTTP ${status}）`
        : "网络异常，请检查 json-server 是否已启动");

    ElMessage.error(msg);

    // 401：登录过期，清掉凭证回登录页
    if (status === 401) {
      localStorage.removeItem("token");
    }
    // 必须继续 reject，页面里的 catch / 三态才有机会生效
    return Promise.reject(err);
  }
);

export default request;