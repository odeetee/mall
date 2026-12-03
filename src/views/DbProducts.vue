<!-- src/views/DbProducts.vue（新增） -->
<script setup>
import { ref, onMounted } from 'vue'
import { getDbMeta, getProductsFromDb, patchProductInDb } from '@/api/database'

const meta = ref(null)
const products = ref([])
const loading = ref(true)
const error = ref('')

async function load() {
  try {
    loading.value = true
    error.value = ''
    // 两个请求都打到 Spring Boot 4 → MySQL
    const [m, list] = await Promise.all([getDbMeta(), getProductsFromDb()])
    meta.value = m
    products.value = list
  } catch (e) {
    error.value = '连不上 Spring Boot 后端：' + e.message +
      '（检查终端 A 是否跑着 gradlew.bat bootRun）'
  } finally {
    loading.value = false
  }
}

async function renameFirst() {
  if (!products.value.length) return
  const first = products.value[0]
  const name = prompt('把第 1 件商品改名为：', first.name)
  if (!name) return
  await patchProductInDb(first.id, { name })  // PATCH → UPDATE products
  await load()  // 重新查库，证明写进去了
}

onMounted(load)
</script>

<template>
<div class="page">
  <h2>商品列表 · 数据来自真实数据库</h2>

  <p v-if="loading">正在查询数据库…</p>
  <p v-else-if="error" class="err">{{ error }}</p>

  <template v-else>
    <div class="meta">
      <strong>数据来源</strong>：{{ meta.database }} ·
      库 {{ meta.database }} · 表 {{ meta.table }} ·
      products 共 {{ meta.products }} 行
      <p class="tip">{{ meta.note }}</p>
    </div>

    <button @click="load">重新查询数据库</button>
    <button @click="renameFirst">改第 1 件商品的名字（写入数据库）</button>

    <table class="grid">
      <thead>
        <tr><th>id</th><th>name</th><th>price</th><th>stock</th><th>category</th></tr>
      </thead>
      <tbody>
        <tr v-for="p in products" :key="p.id">
          <td>{{ p.id }}</td>
          <td>{{ p.name }}</td>
          <td>¥{{ p.price }}</td>
          <td>{{ p.stock }}</td>
          <td>{{ p.category }}</td>
        </tr>
      </tbody>
    </table>

    <p v-if="!products.length">products 表是空的，去 5.1 重新执行种子数据。</p>
  </template>
</div>
</template>

<style scoped>
.page { padding: 24px; }
.meta { background: #EEF4FC; color: #185FA5; padding: 12px; margin-bottom: 12px; }
.tip { font-size: 13px; }
.err { color: #C4442B; }
button { margin-right: 8px; padding: 6px 12px; }
.grid { border-collapse: collapse; margin-top: 12px; width: 100%; }
.grid th, .grid td { border: 1px solid #D8DEE8; padding: 6px 10px; text-align: left; }
</style>