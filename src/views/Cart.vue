<template>
  <div class="page">
    <h2 class="title">购物车（Store 最小验证页）</h2>
    <p class="tip">
      本案例只做一件事：验证 store 读写正常、响应式生效、刷新不丢数据。
      完整购物车页面在案例 2 实现。
    </p>

    <el-button type="primary" @click="addDemo">加入一件演示商品</el-button>
    <el-button @click="cart.clear()">清空</el-button>

    <p class="stat">
      件数：{{ totalCount }} · 合计：¥{{ totalPrice }} · 是否为空：{{ isEmpty }}
    </p>

    <ul class="list">
      <li v-for="it in items" :key="it.id">
        {{ it.name }} × {{ it.count }} = ¥{{ it.count * it.price }}
      </li>
    </ul>

    <p class="tip">
      按 F5 刷新页面，上面的数字应该还在——这就是 persist 生效的证据。
      再打开 F12 → Application → Local Storage，能看到名为 cart 的键。
    </p>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()

// 重点：用 storeToRefs 解构，保持响应式
// 直接解构会拿到快照，页面不会自动更新
const { items, totalCount, totalPrice, isEmpty } = storeToRefs(cart)

function addDemo() {
  cart.add({
    id: 1,
    name: '机械 Key',
    price: 199,
    stock: 5,
    img: '/img/keyboard.png',
  })
}
</script>

<style scoped>
.page {
  padding: 20px;
}
.title {
  margin: 0 0 8px;
  font-size: 22px;
  color: #1f2329;
}
.tip {
  margin: 12px 0 16px;
  font-size: 14px;
  line-height: 1.7;
  color: #888780;
}
.stat {
  margin: 20px 0;
  padding: 14px 16px;
  font-size: 16px;
  font-weight: 700;
  color: #185fa5;
  background: #eef4fc;
  border-radius: 8px;
}
.list {
  padding-left: 20px;
  font-size: 14px;
  line-height: 1.9;
  color: #1f2329;
}
</style>