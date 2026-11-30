# Unwindart UI/UX 原型

在仓库根目录启动静态预览。

```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory prototype/unwindart
```

| 页面 | 预览路径 | 页面文件 | 桌面截图 | 手机截图 |
| --- | --- | --- | --- | --- |
| 首页 | `/index.html` | `index.html`、`home.js` | [1440 px](screenshots/home-1440.webp) | [375 px](screenshots/home-375.webp) |
| 商品集合页 | `/collection.html` | `collection.html`、`collection.js` | [1440 px](screenshots/collection-1440.webp) | [375 px](screenshots/collection-375.webp) |
| 商品详情页 | `/product.html?id=clay` | `product.html`、`product.js` | [1440 px](screenshots/product-1440.webp) | [375 px](screenshots/product-375.webp) |

`styles.css` 提供全局 Token、组件及响应式布局。`shared.js` 提供导航、页脚、商品卡片、示例商品和模拟购物袋。`assets/` 保存本地 WebP 素材。`screenshots/` 保存六张全页截图。

## 验证记录

Chrome 在 1440、768 和 375 px 下验证了三个页面的图片加载、单一 H1、无横向溢出和无控制台错误。

- 首页验证首屏 CTA 进入集合页、四类工艺入口渲染、手机菜单展开及 Escape 关闭。
- 集合页验证工艺与价格组合筛选、清除筛选、价格排序、无结果状态、分页、桌面悬停换图，以及点选商品进入详情。
- 详情页验证缩略图换图、礼盒选项改变价格、数量为 2 的模拟加购提示。

## 图片与演示数据

产品图由内置 ImageGen 生成，采用两组摄影风格接触样片并各裁切为六张 WebP。第一组指令为自然光下的成人手作编辑摄影，包含捏陶过程、完成的陶器、陶艺工具平铺、琥珀玻璃蜡烛、鼠尾草绿钩针织物和压花相框。第二组使用相同自然色系，包含蜡烛近景、钩针制作、压花材料和三张成品场景。图片、价格、项目时间与作品栏均用于评审，正式商品需以实物和授权素材为准。

购物袋仅保存当前浏览器会话中的示例数量，订阅表单仅显示本地反馈。
