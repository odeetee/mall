<script setup>
const props = defineProps({
  goods: { type: Object, required: true },
  selected: { type: Boolean, default: false },
  // 新增：PPT 的 compact
  compact: { type: Boolean, default: false }
})

// 新增：抛出 add 事件
const emit = defineEmits(['add'])
</script>

<!-- 第七周案例三：局部自定义指令 v-focus -->
<template>
  <div class="product-card" :class="{active: selected, compact }">
    <!-- cover 具名插槽：图片区域，给默认图片 -->
    <slot name="cover">
      <img :src="goods.img" :alt="goods.name" width="200px" height="200px" />
    </slot>

    <!-- title 具名插槽：商品标题区域 -->
    <slot name="title">
      <h3>{{ goods.name }}</h3>
    </slot>

    <p class="price">¥{{ goods.price }}</p>

    <!-- 新增：加入购物车按钮 -->
    <button
      class="add-btn"
      :disabled="goods.stock <= 0"
      @click.stop="emit('add', goods)"
    >
      {{ goods.stock > 0 ? '加入购物车' : '暂时缺货' }}
    </button>
  </div>
</template>

<style scoped>
.product-card {
  border: 1px solid #E3E6EB;
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.card-media {
  width: 100%;
  height: 140px;
  border-radius: 8px;
  overflow: hidden;
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-media img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.product-card h3 {
  font-size: 15px;
  margin: 0;
  min-height: 40px;
}

.product-card .price {
  color: #E8442E;
  font-weight: bold;
  margin: 0;
}

.product-card .on {
  color: #16A34A;
}
/* 新增选中蓝色边框 */
.product-card.active {
  border: 2px solid #409eff;
}
/* 紧凑模式 */
.product-card.compact {
  padding: 12px;
}

.add-btn {
  width: 100%;
  height: 36px;
  font-size: 14px;
  font-family: inherit;
  color: #fff;
  background: #185FA5;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
.add-btn:hover {
  background: #0C447C;
}
/* 缺货禁用样式，PPT 新增 */
.add-btn:disabled {
  background: #B8C4D2;
  cursor: not-allowed;
}
</style>