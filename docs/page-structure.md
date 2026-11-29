# Unwindart 页面信息架构与核心页面规范

> 阶段 2 · 页面结构 V1.0  
> 设计依据：Sculpd 的生活方式摄影与套装叙事；The Woobles 的分类、难度筛选、商品卡片、礼品入口与教程支持。只借鉴交互模式，不复制品牌素材、文案或代码。

## 1. 全站导航

桌面主导航建议：
- Shop：Shop All、按 Craft 分类、Best Sellers、New Arrivals
- Shop by Mood：Unwind、Focus、Create Together、Explore
- Gifts：Gift Sets、Gifts Under $50、Gifts Under $100、Gift Card（上线后再启用）
- Learn：Tutorials、Craft Guides、Journal
- Our Story

右侧功能：Search、Account、Cart。移动端使用菜单抽屉，Cart 保持可见。

公告栏只展示真实有效信息，例如配送政策、当前促销或新品；不使用虚假倒计时和虚假库存提示。

## 2. 首页 Home

目标：在首屏 5 秒内让用户理解品牌卖什么、适合谁、如何开始。

页面顺序：
1. Announcement Bar：配送/活动信息。
2. Header：Logo、导航、搜索、账户、购物车。
3. Hero：成人手作生活方式主视觉；标题 “Make Time to Unwind.”；副文案 “Thoughtful craft kits for slower, more creative moments.”；主 CTA “Shop Craft Kits”，次 CTA “Find Your Craft”。
4. Shop by Craft：用 4–6 个重点分类入口，避免首屏塞满 10 个分类。
5. Best Sellers：真实热销商品；无销售数据前使用 “Featured Kits”，不伪装畅销榜。
6. Shop by Mood：Unwind / Focus / Create Together / Explore，以体验场景引导发现商品。
7. How It Works：Everything Included → Follow Simple Tutorials → Enjoy Your Finished Creation。只有确实包含教程、材料时才作此承诺。
8. Editorial Feature：每期突出一个创作主题或产品系列。
9. Customer Creations：真实用户作品、授权图片与评价。
10. Journal / Tutorials：提供可索引的教程和创作指南。
11. Newsletter：明确订阅价值与隐私说明。
12. Footer：Shop、Help、About、Policies、社交账号、支付/配送信息。

## 3. 商品集合页 Collection

目标：帮助用户快速缩小选择范围。

结构：
1. Breadcrumb。
2. H1 + 80–160 字分类介绍（自然包含分类关键词，不堆词）。
3. 分类子入口（适用时）。
4. 商品数量、排序、筛选。
5. 商品网格。
6. 分类指南/选购建议。
7. FAQ（回答该分类真实常见问题）。
8. 相关分类与教程。

筛选字段：
- Craft Type：产品分类。
- Skill Level：First Project / Beginner / Confident Beginner / Intermediate。
- Price：价格区间。
- Time to Make：制作时长（数据完善后启用）。
- Occasion / Mood：适用场景（数据完善后启用）。
- Availability：库存状态（仅有真实库存数据时启用）。

排序：
- Featured、Best selling（有销售数据后启用）、Price low/high、Newest、Rating（有真实评价后启用）。

商品网格：
- 桌面 3–4 列，平板 2–3 列，手机 2 列；窄屏允许 1 列。
- 商品卡片信息：主图、商品名、价格、难度标签、可选评价。
- 商品图片 hover 替换为材料平铺/成品图；触屏设备不依赖 hover 才能获取信息。
- 分页优先采用可抓取的标准链接；不要只用无限滚动。

## 4. 商品详情页 Product Detail

目标：回答购买前的关键问题，降低“买回去不会做/材料不齐/与图片不符”的顾虑。

桌面布局：左侧商品媒体画廊，右侧购买信息；移动端媒体在上、购买信息紧随其后。

购买区：
1. Breadcrumb。
2. 商品标题。
3. 真实评分与评价数量（无评价时隐藏）。
4. 价格、促销价及合法的价格比较展示。
5. 简短价值主张。
6. 规格选项（颜色、款式、套装等）。
7. 数量。
8. 库存与配送提示（真实数据）。
9. Add to Cart。
10. 支付方式提示（按实际支付渠道）。

商品媒体建议：
- 主图、材料平铺、制作步骤、手部过程、完成效果、包装清单、尺寸/比例。
- 视频作为补充，首屏不自动播放有声音的视频。

详情内容顺序：
1. What You'll Create：完成品展示。
2. What's in the Kit：逐项材料清单与数量。
3. How It Works：步骤、教程形式、是否需要额外工具。
4. Skill Level & Time：难度、预计制作时间及其依据。
5. Product Details：尺寸、材质、颜色、护理/安全信息。
6. Shipping & Returns：链接到政策页。
7. Reviews：真实购买评价。
8. FAQ：零基础、材料补充、工具要求、成品差异等。
9. Related Kits / Complete the Set。

必须明确区分“套装内包含”与“需要用户另行准备”的材料，不能只用氛围文案替代商品规格。

## 5. 购物流程页面

- Cart：商品、规格、数量、价格、优惠码、运费提示、继续购物、结账。
- Checkout：尽量使用 WooCommerce 标准结账流程；先确保稳定与支付兼容，再做视觉定制。
- Order Confirmation：订单号、商品明细、配送信息、教程入口（若有）。
- Account：订单历史、地址、账户信息；不强制游客先注册。

## 6. 内容与信任页面

上线前最低限度：
- Our Story
- Contact
- FAQ / Help
- Shipping Policy
- Returns & Refunds
- Privacy Policy
- Terms of Service
- Product Safety / Care（按商品需要）

Learn 内容：
- Beginner Guides
- Project Tutorials
- Craft Inspiration
- Material & Care Guides

内容必须围绕真实产品、真实材料和真实制作步骤，不能凭空写用户评价或实验结果。

## 7. 页面 SEO 基础

- 每页一个清晰 H1，标题层级语义正确。
- 分类页提供独立 title、meta description、可读 URL 和原创介绍。
- 商品页使用 WooCommerce 商品数据与适用的 Product 结构化数据。
- 图片文件名、alt 与图片内容一致。
- 变体 URL、筛选参数和分页需制定 canonical / index 策略，避免重复内容。
- 面包屑使用可访问语义与适用结构化数据。
- FAQ 只写真实可见且有用的问答，不为结构化数据而堆砌内容。

## 8. 核心验收场景

- 手机端可以从首页进入分类、筛选商品、查看详情、选择规格、加购和结账。
- 键盘可完成主要导航和购买操作。
- 图片加载失败时页面仍可识别商品。
- 无真实评价、销量或库存数据时不显示虚构指标。
- 商品规格、购物车价格与结账价格一致。
- 页面有明确加载、空结果、错误和成功状态。
