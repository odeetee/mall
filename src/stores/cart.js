import { ref, computed } from "vue";
import { defineStore } from "pinia";

export const useCartStore = defineStore(
  "cart",
  () => {
    // -------- state：状态 --------
    // 购物车数组，每一项：{ id, name, price, img, stock, count }
    const items = ref([]);

    // -------- getters：计算属性 --------
    // 商品总数量
    const totalCount = computed(() =>
      items.value.reduce((sum, it) => sum + it.count, 0)
    );

    // 总价
    const totalPrice = computed(() =>
      items.value.reduce((sum, it) => sum + it.count * it.price, 0)
    );

    // 是否为空
    const isEmpty = computed(() => items.value.length === 0);

    // -------- actions：方法 --------
    // 加入购物车，count 默认是 1
    function add(product, count = 1) {
      // 看看购物车里有没有这个商品
      const found = items.value.find((it) => it.id === product.id);
      if (found) {
        // 已有：数量累加
        found.count += count;
        return;
      }
      // 没有：新增一条
      items.value.push({
        id: product.id,
        name: product.name,
        price: Number(product.price),
        img: product.img,
        stock: product.stock ?? 0,
        count,
      });
    }

    // 数量 +1
    function increase(id) {
      const found = items.value.find((it) => it.id === id);
      if (found) found.count += 1;
    }

    // 数量 -1，减到 0 直接删掉
    function decrease(id) {
      const found = items.value.find((it) => it.id === id);
      if (!found) return;
      found.count -= 1;
      if (found.count <= 0) remove(id);
    }

    // 直接设置数量，防止非法值
    function setCount(id, count) {
      const next = Number(count);
      // 不是合法数字 或者 小于 1 → 不处理
      if (!Number.isFinite(next) || next < 1) return;
      const found = items.value.find((it) => it.id === id);
      if (found) found.count = next;
    }

    // 删除指定商品
    function remove(id) {
      // filter：保留 id 不等于目标的，等于的就过滤掉
      items.value = items.value.filter((it) => it.id !== id);
    }

    // 清空购物车
    function clear() {
      items.value = [];
    }

    // 暴露出去，组件才能拿到
    return {
      items,
      totalCount,
      totalPrice,
      isEmpty,
      add,
      increase,
      decrease,
      setCount,
      remove,
      clear,
    };
  },
  {
    // 持久化，刷新页面还在
    persist: true,
  }
);