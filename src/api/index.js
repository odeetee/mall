import * as product from "./product";
import * as auth from './auth';
// ============================================================ 
// 第 09 周留下的契约：页面只认 api.getProduct / getProducts / 
// saveProduct / deleteProduct 这四个方法。 
// 第 10 周只换掉方法体（MOCK 数组 -> 真实 HTTP 请求）， 
// 方法名、参数、返回值形状全部保持不变。 
// 因此 ProductDetail.vue 与 AdminProducts.vue 一行都不用改。 
// ============================================================ 
 
// 表单 -> 接口字段。做三件事： 
// 1. 去掉 id（新增时不让前端指定主键） 
// 2. price / stock 统一转数字（表单里可能是字符串） 
// 3. img 给默认值，避免新增商品没有封面 
function toPayload(form) {
  const { id, ...rest } = form;
  return {
    name: rest.name,
    price: Number(rest.price),
    category: rest.category,
    stock: Number(rest.stock ?? 0),
    img: rest.img || "/img/hub.avif",
  };
}

export const api = {
  getProducts(params) {
    return product.getProducts(params);
  },

  getProduct(id) {
    return product.getProduct(id);
  },

  // 有 id 就是修改，没有 id 就是新增 —— 和第 09 周的规则完全一致
  saveProduct(form) {
    const payload = toPayload(form);
    return form.id != null
      ? product.updateProduct(form.id, payload)
      : product.createProduct(payload);
  },

  deleteProduct(id) {
    return product.deleteProduct(id);
  },

   // ===== 案例 3 新增这两行 =====
  login: auth.login,
  logout: auth.logout,
};