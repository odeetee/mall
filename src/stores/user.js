import { ref, computed } from "vue";
import { defineStore } from "pinia";

// 导入 api 模块，里面封装了登录相关接口
import { api } from "@/api";

// 定义用户 Store
export const useUserStore = defineStore(
  "user",
  () => {
    // ================= state 状态 =================
    // token：登录凭证
    const token = ref("");
    // userInfo：用户详细信息（用户名、昵称、角色）
    const userInfo = ref(null);

    // ================= getters 计算属性 =================
    // isLogin：判断用户是否已经登录
    const isLogin = computed(() => Boolean(token.value));

    // ================= actions 方法 =================
    /**
     * 登录方法
     * @param {Object} form 登录表单 { username, password }
     */
    async function login(form) {
      // 调用登录接口，拿到后端返回数据
      const data = await api.login(form);

      // 将返回的 token 和用户信息保存到 store
      token.value = data.token;
      userInfo.value = {
        username: data.username,
        nickname: data.nickname,
        role: data.role,
      };

      // 兼容第 10 周写好的 request.js 请求拦截器
      // 拦截器是从 localStorage 读取 token，所以这里同步存一份
      localStorage.setItem("token", data.token);

      return data;
    }

    /**
     * 退出登录
     */
    function logout() {
      // 清空 store 里的登录状态
      token.value = "";
      userInfo.value = null;
      // 调用退出接口，后续要清理缓存只需要改这一处
      api.logout();
    }

    // 向外暴露变量和方法，组件里可以直接使用
    return { token, userInfo, isLogin, login, logout };
  },
  {
    // 持久化配置
    persist: {
      // 存在 localStorage 里的 key，避免和其他 store 重名冲突
      key: "mall-user",
      // 指定需要持久化保存的字段，刷新页面自动恢复
      paths: ["token", "userInfo"],
    },
  }
);