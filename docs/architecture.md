# Unwindart 技术架构

## 1. 当前架构边界

Unwindart 第一版采用 WordPress + WooCommerce，先完成内容展示、商品目录、购物车、结账、订单和基础 SEO。采用轻量自定义主题与业务插件分离的结构。

- WordPress：内容管理、用户、页面与媒体。
- WooCommerce：商品、SKU、变体、库存、购物车、订单和结账。
- Theme `unwindart`：页面模板、组件、样式和前端交互。
- Plugin `unwindart-core`：项目专属业务扩展、配置和集成。
- Docker：本地开发环境。
- Nginx + PHP-FPM + MariaDB：运行基础设施。
- Redis：缓存基础设施，启用前需选择兼容缓存插件并验证。
- Cloudflare：后续用于 DNS、CDN、安全和缓存策略；R2 只在媒体规模和成本确有需要时引入。

## 2. 代码职责

### Theme
负责 Header/Footer、Home、Archive、Single Product、Page 模板、少量 WooCommerce 模板覆盖、设计 Token、响应式样式和前端交互。

不负责商品业务数据持久化、订单状态逻辑、支付、税务、物流计算或第三方服务业务规则。

### Plugin
负责项目级配置与功能开关、WooCommerce 扩展挂钩、必要的结构化商品字段、SEO/GEO 辅助集成（避免与 SEO 插件重复）、后续 WebAR 集成接口、数据迁移与卸载策略。

不要重新实现 WooCommerce 已有的商品、订单、支付或库存功能。

## 3. 建议目录

```text
wordpress/wp-content/
├── themes/unwindart/
│   ├── assets/{css,fonts,images,js}/
│   ├── inc/
│   ├── template-parts/{header,footer,home,product,components}/
│   ├── woocommerce/
│   ├── functions.php
│   ├── index.php
│   └── style.css
└── plugins/unwindart-core/
    ├── includes/
    ├── modules/
    └── unwindart-core.php
```

按实际需要增加文件，不要求为了匹配目录树而创建空目录。

## 4. 技术原则

- 优先使用 WordPress / WooCommerce 原生能力和标准 Hook。
- 主题与插件使用命名空间或唯一前缀，避免全局函数冲突。
- 落实输入验证、权限检查、nonce、输出转义和 SQL 安全。
- 不直接修改 WordPress 核心或 WooCommerce 源码。
- 不把密钥、生产数据库、真实用户数据或上传媒体提交到 Git。
- 记录依赖插件名称、用途、版本、许可证、更新策略和替代方案。
- WooCommerce 模板覆盖记录来源版本并定期检查过期。
- 核心购买流程不能依赖复杂 JavaScript 才能工作。

## 5. 性能策略

- 图片使用 WebP/AVIF 与响应式 srcset（验证兼容性）。
- 首屏主视觉优先加载，非首屏图片懒加载。
- 控制字体、脚本和第三方追踪数量。
- 缓存排除 Cart、Checkout、My Account 等动态页面及 WooCommerce 会话 Cookie。
- 上线前测试 Core Web Vitals、移动网络和结账稳定性。
- Redis 对象缓存需安装兼容插件并验证命中与失效行为。

## 6. AR / SEO / GEO 边界

- WebAR：独立模块集成，先对适合的平面商品试点；确认目标手机浏览器、资源格式、权限提示、降级方案和性能。
- SEO：使用一个主要 SEO 插件负责 metadata、canonical、sitemap、schema，避免重复输出。
- GEO：重点是清晰品牌/商品实体、原创问答、作者与来源、可抓取页面和一致产品信息，不承诺 AI 推荐结果。
- 结构化数据优先遵循 WooCommerce 与所选 SEO 插件能力，避免重复 Product / Offer Schema。

## 7. 环境与部署

本地环境按 README 的 Docker Compose 指令运行。生产环境需独立配置 HTTPS、域名、备份恢复、生产数据库、最小权限、安全更新、支付 Webhook、邮件、监控日志和回滚。服务器、支付网关、物流商和多币种方案尚未确定，不预设具体供应商。

## 8. 阶段三接入契约

主题通过 `after_setup_theme` 声明 WooCommerce 支持，通过 `wp_enqueue_scripts` 加载主题样式。基础模板保留 `wp_head()`、`wp_body_open()`、`wp_footer()`。WooCommerce 继续提供商店和商品详情模板。Core 插件声明 WooCommerce 依赖，项目专属功能有实际需求时才注册 Hook 或接口。

| 原型入口 | 阶段四接入点 | 数据来源 |
| --- | --- | --- |
| `prototype/unwindart/index.html` | `front-page.php` 和主题组件，使用原生商品查询 | WooCommerce 精选商品、发布商品和 `product_cat` |
| `prototype/unwindart/collection.html` | 原生商店和商品分类归档，优先调整 Hook 和样式 | 主查询、商品属性、原生目录排序与分页 |
| `prototype/unwindart/product.html` | 原生商品详情 Hook、图库和可变商品表单 | `WC_Product` 的名称、价格、图片、库存和变体，及原生评价 |
| 原型购物袋 | WooCommerce 原生购物车、结账与会话 | WooCommerce Store API 或原生表单与区块 |

商品分类使用 `product_cat`，编辑专题使用 `product_tag`，难度与制作时长沿用 `pa_skill_level` 和 `pa_project_time`。盒内清单、操作步骤和需自备材料第一版使用 WooCommerce 商品描述及标准属性。若真实商品数据需要独立字段，由 Core 通过 WooCommerce 商品 CRUD 管理元数据。本阶段无需迁移或创建表。详见 [商品分类与数据规范](product-taxonomy.md)。

| 接口 | 使用边界 |
| --- | --- |
| `GET /wp-json/wc/store/v1/products`、`/products/categories` | 公开目录数据。主题优先使用服务端原生查询，前端确需异步加载时可使用这些接口。 |
| `GET /wp-json/wc/store/v1/cart`、`POST /wp-json/wc/store/v1/cart/add-item` | 当前会话的购物车。同源浏览器写入使用 Store API 返回的 `Nonce`，独立客户端可使用 `Cart-Token`。 |
| `/wp-json/wc/store/v1/checkout` | 交给 WooCommerce 原生结账区块及支付集成。 |
| `/wp-json/wc/v3/` | 管理级集成，凭据保存在服务端。 |
| `/wp-json/unwindart/v1/` | 项目扩展预留命名空间，当前无自定义路由。 |

阶段四接入时，按 [Store API Nonce](https://developer.woocommerce.com/docs/apis/store-api/nonce-tokens/) 和 [Cart Token](https://developer.woocommerce.com/docs/apis/store-api/cart-tokens/) 的要求处理会话。商品价格、可购状态、优惠、税费、运费和订单状态均以 WooCommerce 返回结果为准。涉及订单的后续扩展使用 WooCommerce CRUD，分别在 HPOS 与传统订单存储模式测试。支付、物流、Webhook 和结账回归留到对应功能接入时验证。

阶段三验收检查 PHP 语法、WordPress 识别主题及插件、主题 Hook 和 WooCommerce 原生路由。验收后再把三个原型的 HTML 结构和 Token 拆成主题组件。更新 WooCommerce 后优先回归原生归档、变体、购物车和 Blocks，只有 Hook 无法覆盖的布局才考虑覆盖模板。
