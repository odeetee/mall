import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
// 下面这三行是新加的
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    // ★ 第 10 周案例 3 修正：加上 directives: true， 
    // AdminProducts.vue 里的 v-loading 指令才会生效。 
    // （第 09 周案例 1 的「常见问题速查」里已经记过这个坑）
    AutoImport({
      resolvers: [ElementPlusResolver({ directives: true })]
    }),
    Components({
      resolvers: [ElementPlusResolver({ directives: true })]
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
 // ✅ 新增代理配置
  server: {
  proxy: {
    // ① 商品 + 证据接口 → Spring Boot 4（真实 MySQL，8080）
    '/api/products': {
      target: 'http://localhost:8080',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, ''),
    },
    '/api/_meta': {
      target: 'http://localhost:8080',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, ''),
    },
    // ② 其余老接口（users / orders / …）→ json-server（3000），原样不动
    '/api': {
      target: 'http://localhost:3000',
      rewrite: (path) => path.replace(/^\/api/, ''),
      changeOrigin: true,
    },
  },
},
})