<template>
  <div class="page">
    <h2 class="title">购物车</h2>

    <!-- 空态 -->
    <div v-if="isEmpty" class="empty">
      <el-empty description="购物车还是空的">
        <router-link to="/products">
          <el-button type="primary">去逛逛商品</el-button>
        </router-link>
      </el-empty>
    </div>

    <template v-else>
      <el-table :data="items" border>
        <el-table-column label="商品" min-width="220">
          <template #default="{ row }">
            <div class="goods">
              <img :src="row.img" :alt="row.name" class="thumb" />
              <span>{{ row.name }}</span>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="单价" width="110">
          <template #default="{ row }">
            <span>¥{{ row.price }}</span>
          </template>
        </el-table-column>

        <el-table-column label="数量" width="190">
          <template #default="{ row }">
            <el-input-number
              :model-value="row.count"
              :min="1"
              :max="Math.max(1, row.stock || 99)"
              size="small"
              @change="(v) => cart.setCount(row.id, v)"
            />
          </template>
        </el-table-column>

        <el-table-column label="小计" width="120">
          <template #default="{ row }">
            <span class="price">¥{{ row.count * row.price }}</span>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="100">
          <template #default="{ row }">
            <el-button size="small" type="danger" @click="cart.remove(row.id)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="summary">
        <span>共 {{ totalCount }} 件商品</span>
        <span class="total">合计：<b>¥{{ totalPrice }}</b></span>
        <el-button type="primary" @click="checkout">去结算</el-button>
        <el-button @click="askClear">清空购物车</el-button>
      </div>
    </template>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()
const { items, totalCount, totalPrice, isEmpty } = storeToRefs(cart)

async function askClear() {
  try {
    await ElMessageBox.confirm('确定清空购物车吗？', '清空确认', {
      type: 'warning',
      confirmButtonText: '确定清空',
      cancelButtonText: '再想想'
    })
    cart.clear()
    ElMessage.success('购物车已清空')
  } catch {
    return // 点再想想直接退出
  }
}

function checkout() {
  // 本周只打通数据流，订单后面再写
  ElMessage.info(`订单功能第 12 周接入，当前合计 ¥${totalPrice.value}`)
}
</script>

<style scoped>
.page {
  padding: 20px;
}
.title {
  margin: 0 0 16px;
  font-size: 22px;
  color: #1F2329;
}
.goods {
  display: flex;
  align-items: center;
  gap: 12px;
}
.thumb {
  width: 48px;
  height: 36px;
  object-fit: cover;
  background: #F7F8FA;
  border-radius: 6px;
}
.price {
  color: #C8442B;
  font-weight: 700;
}
.summary {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-top: 20px;
  padding: 16px 20px;
  font-size: 15px;
  color: #1F2329;
  background: #F7F8FA;
  border-radius: 8px;
}
.total {
  margin-right: auto;
}
.total b {
  font-size: 20px;
  color: #C8442B;
}
</style>