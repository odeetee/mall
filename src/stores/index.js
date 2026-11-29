import { createPinia } from "pinia";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";

// 创建 pinia 实例
export const pinia = createPinia();
// 挂上持久化插件
pinia.use(piniaPluginPersistedstate);