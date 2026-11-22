// ============================================================
// 数据层（第 09 周：仍是假数据，第 10 周接 Axios 后替换成本）
// ------------------------------------------------------------
// 本周只关心组件库，数据先用内存里的假数组顶着。
// 但「数据从接口来」这件事必须从一开始就立好规矩：
//
// 页面永远只认 api.getProducts / api.saveProduct / api.deleteProduct
// 永远不直接改后端数组
// 第 10 周把下面几个方法体换成真实请求，页面代码一行都不用改。
// ============================================================

// MOCK 数据
const MOCK = [
  { id: 1, name: '机械 Key', price: 199, stock: 5, category: 'keyboard', img: '/img/keyboard.png' },
  { id: 2, name: '无线 Mouse', price: 99, stock: 12, category: 'mouse', img: '/img/mouse.png' },
  { id: 3, name: 'USB-C 扩展坞', price: 159, stock: 0, category: 'hub', img: '/img/hub.png' },
  { id: 4, name: '罗技 mouse', price: 159, stock: 20, category: 'mouse', img: '/img/mouse.png' },
  { id: 5, name: '微软 key', price: 159, stock: 0, category: 'keyboard', img: '/img/keyboard.png' },
  { id: 6, name: '机械 Key', price: 199, stock: 5, category: 'keyboard', img: '/img/keyboard.png' },
  { id: 7, name: '无线 Mouse', price: 99, stock: 12, category: 'mouse', img: '/img/mouse.png' },
  { id: 8, name: 'USB-C 扩展坞', price: 159, stock: 0, category: 'hub', img: '/img/hub.png' },
  { id: 9, name: '罗技 mouse', price: 159, stock: 20, category: 'mouse', img: '/img/mouse.png' },
  { id: 10, name: '微软 key', price: 159, stock: 0, category: 'keyboard', img: '/img/keyboard.png' },
  { id: 11, name: '机械 Key', price: 199, stock: 5, category: 'keyboard', img: '/img/keyboard.png' },
  { id: 12, name: '无线 Mouse', price: 99, stock: 12, category: 'mouse', img: '/img/mouse.png' },
  { id: 13, name: 'USB-C 扩展坞', price: 159, stock: 0, category: 'hub', img: '/img/hub.png' },
  { id: 14, name: '罗技 mouse', price: 159, stock: 20, category: 'mouse', img: '/img/mouse.png' },
  { id: 15, name: '微软 key', price: 159, stock: 0, category: 'keyboard', img: '/img/keyboard.png' }
]

// 模拟网络延迟，让 loading 状态看得见
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// 下一次新增用的 id：取当前最大 id + 1
function nextId() {
  return MOCK.reduce((max, p) => Math.max(max, p.id), 0) + 1
}

export const api = {
  // 第 08 周：商品详情在用
  async getProduct(id) {
    await delay(300)
    // 路由里的 id 是字符串，不转数字取不到
    const product = MOCK.find((p) => p.id === Number(id))
    if (!product) {
      // 抛错，交给页面里的 catch 处理，演示 fail 状态
      throw new Error('商品不存在：' + id)
    }
    return product
  },

  // 第 09 周：后台列表取数
  async getProducts() {
    await delay(300)
    // 返回副本，页面碰不到原始 MOCK
    return MOCK.map((p) => ({ ...p }))
  },

  // 第 09 周：新增 / 修改
  // 有 id 就是修改，没有 id 就是新增；改完返回最新的一条
  async saveProduct(form) {
    await delay(300)
    const payload = {
      name: form.name,
      price: Number(form.price),
      category: form.category,
      stock: form.stock ?? 0,
      img: form.img || '/img/hub.png',
    }

    // 修改
    if (form.id != null) {
      const target = MOCK.find((p) => p.id === Number(form.id))
      if (!target) throw new Error('商品不存在：' + form.id)
      Object.assign(target, payload)
      return { ...target }
    }

    // 新增
    const created = { id: nextId(), ...payload }
    MOCK.unshift(created)
    return { ...created }
  },

  // 第 09 周：删除
  async deleteProduct(id) {
    await delay(300)
    const index = MOCK.findIndex((p) => p.id === Number(id))
    if (index === -1) throw new Error('商品不存在：' + id)
    MOCK.splice(index, 1)
    return { id: Number(id) }
  },
}