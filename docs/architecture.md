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
