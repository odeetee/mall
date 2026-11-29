import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
// 新增这一行
import './styles/theme.css'
// 加上 element 基础样式
import 'element-plus/dist/index.css'
import { pinia } from './stores'

const app = createApp(App)

// 顺序：pinia 先注册，再注册路由
app.use(pinia)
app.use(router)

// 还有 v-focus 自定义指令
app.directive('focus', {
  //绑定了这个指令的 DOM 元素，刚被渲染、插到页面上的时候触发
  mounted(el, binding) {
    //el.focus()：原生 JS，让输入框拿到光标、自动聚焦
    if (binding.value !== false) el.focus()
  },
  //组件更新、这个 DOM 元素被重新渲染之后触发
  updated(el, binding) {
    if (binding.value !== false) el.focus()
  },
  //这个 DOM 元素要从页面上删掉的时候触发
  unmounted(el) {
    //el.blur()：取消焦点，把光标移走
    el.blur()
  }
})

app.mount('#app')
