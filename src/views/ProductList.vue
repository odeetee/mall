<template>
  <div class="page">
    <!-- 挪到最外面，全程都显示 -->
    <SearchBar
      v-model:keyword="query"
      v-model:category="category"
      v-model:price-max="priceMax"
      v-model:desc="desc"
      :categories="categories"
      :cart-count="cartCount"
      @search="onSearch"
      @reset="onReset"
    />
    <!-- 加载态：骨架屏，和PPT一致 -->
    <div v-if="loading" class="skeleton">
      <div class="bar"></div>
      <div class="bar short"></div>
      <div class="hint">加载中……</div>
    </div>

    <!-- 错误态 -->
    <div v-else-if="errorMsg" class="error">
      <el-alert :title="errorMsg" type="error" show-icon :closable="false" />
      <el-button type="primary" class="retry" @click="load">重试</el-button>
    </div>

    <!-- 成功：原来你全部的代码原样放这里！ -->
    <div v-else>
      <!-- 第七周案例三：局部自定义指令 v-focus -->
      <!-- 视图切换按钮，用来切换网格/列表 -->
      <div class="view-switch">
        <button @click="viewType = ProductGrid">网格视图</button>
        <button @click="viewType = ProductRow">列表视图</button>
      </div>

      <p class="tip" v-show="query">共 {{ sorted.length }} 件商品 · 数据来自 json-server · 点击卡片进入详情页</p>
      
      <!-- KeepAlive 包裹动态组件，缓存状态验收项 -->
      <KeepAlive>
        <component
          :is="viewType"
          :list="sorted"
          :selected-id="selectedId"
          @select="selectedId = $event"
          @go-detail="goDetail"
          @go-detail-props="goDetailProps"
          @add="addToCart"
        />
      </KeepAlive>

      <el-empty v-if="sorted.length === 0" description="没有找到相关产品" />
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import ProductCard from '@/components/ProductCard.vue'
import { useProductFilter } from '@/composables/useProductFilter'
import SearchBar from '@/components/SearchBar.vue'
import ProductGrid from '@/components/ProductGrid.vue'
import ProductRow from '@/components/ProductRow.vue'
import { useRouter } from 'vue-router'
import { api } from '@/api'
// 顶部import追加
import { storeToRefs } from 'pinia'
import { ElMessage } from 'element-plus'
import { useCartStore } from '@/stores/cart'

const router = useRouter()
// 拿到pinia的购物车
const cart = useCartStore()
const { totalCount: cartCount } = storeToRefs(cart)
// 数据源：不再写死，等待接口赋值
const products = ref([])

// ========= 新增：三态 =========
const loading = ref(false)
const errorMsg = ref('')

async function load() {
  loading.value = true
  errorMsg.value = ""
  try {
    products.value = await api.getProducts()
  } catch (e) {
    errorMsg.value = '商品加载失败：' + (e.message || '未知错误') +
      '（请确认 pnpm mock 已启动、Vite 代理已配置）'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  load()
})

// 解构拿到所有状态
const { query, search, category, priceMax, desc, categories, sorted, doSearch } = useProductFilter(products)

// ========== 第七周案例三：动态视图相关 ==========
// 可选：ProductGrid / ProductRow
const viewType = ref(ProductGrid)

// 新增：卡片选中id
const selectedId = ref(null)

// 页面加载回填草稿
query.value = localStorage.getItem('kw') || ''

// 草稿保存：query存入localStorage
watch(query, (newVal) => {
  localStorage.setItem('kw', newVal)
}, { immediate: true })
// 补充两个事件处理函数（onSearch、onReset）
function onSearch(kw) {
  doSearch(kw)
}
function onReset() {
  // 这里是业务状态重置！重点多了 search.value = ''
  query.value = ''
  search.value = ''   // 关键！useProductFilter里真正拿来过滤的变量
  category.value = 'all'
  priceMax.value = Infinity
  desc.value = false
  localStorage.removeItem('kw')
}
function addToCart(goods) {
  cart.add(goods)
  ElMessage.success(`已加入 ${goods.name}`)
}

// 写法1：编程式，拼路径，跳到 useRoute 版本详情
function goDetail(goods) {
  router.push(`/products/${goods.id}`)
}
// 写法3：编程式，拼路径，跳到 props 版本详情
function goDetailProps(goods) {
  router.push(`/props/${goods.id}`)
}

</script>
<style scoped>
.page {
  padding: 20px;
}
.tip {
  margin: 0 0 12px;
  font-size: 13px;
  color: #888780;
}
.alt {
  color: #888780;
  font-size: 13px;
}
.link {
  display: inline-block;
  margin-top: 16px;
  margin-right: 16px;
}
.product-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.view-switch {
  margin: 12px;
  gap: 8px;
  display: flex;
}

/* 新增：骨架屏 + 错误 */
.skeleton {
  padding: 24px 0;
}
.bar {
  height: 18px;
  margin-bottom: 12px;
  background: #F2F3F5;
  border-radius: 6px;
}
.bar.short {
  width: 40%;
}
.hint {
  margin: 8px 0;
  font-size: 13px;
  color: #888780;
}
.error {
  padding: 24px 0;
}
.retry {
  margin-top: 16px;
}
</style>