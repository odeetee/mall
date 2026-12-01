<template>
  <div class="login">
    <el-card class="card" shadow="always">
      <h2 class="title">微商城后台</h2>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="70px" @submit.prevent>
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" placeholder="请输入用户名" size="large" :prefix-icon="User" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" type="password" placeholder="请输入密码" size="large" show-password :prefix-icon="Lock" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size="large" class="submit" :loading="loading" @click="onLogin">
            登录
          </el-button>
        </el-form-item>
      </el-form>
      <p class="hint">演示账号：admin / 123456（来自 db.json 的 users 表）</p>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'
import { api } from '@/api'

import { useUserStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const user = useUserStore()

const formRef = ref(null)
const loading = ref(false)
const form = reactive({
  username: '',
  password: ''
})

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '长度 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码至少 6 位', trigger: 'blur' }
  ]
}

async function onLogin() {
  // 1. 表单校验
  try {
    await formRef.value.validate()
  } catch {
    ElMessage.warning('请先修正表单中的错误')
    return
  }

  loading.value = true
  try {
    // ★ 第 11 周改动：页面不再碰 localStorage、不直接调 api.login， 
    // 一切交给 store 的 action。页面只负责「触发」和「反馈」。 
    const data = await user.login({
      username: form.username,
      password: form.password,
    })

    ElMessage.success(`欢迎回来，${data.nickname}`)

    // 跳转：从哪来就回哪去，默认到首页
    const target = route.query.from || '/'
    router.replace(target)
  } catch (e) {
    // 捕获账号密码错误这类业务报错
    if (!e.response) {
      ElMessage.error('登录失败：' + e.message)
    }
  } finally {
    // 无论成功失败，关闭加载
    loading.value = false
  }
}
</script>

<style scoped>
.login {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: #f2f6fa;
}
.card {
  width: 380px;
}
.title {
  margin: 0 0 24px;
  font-size: 20px;
  text-align: center;
  color: #1f2329;
}
.submit {
  width: 100%;
}
.hint {
  margin: 12px 0;
  font-size: 12px;
  text-align: center;
  color: #888780;
}
</style>