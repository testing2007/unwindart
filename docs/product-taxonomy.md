# Unwindart 商品分类与 WooCommerce 数据规范

> 阶段 2 · 商品体系 V1.0  
> 当前分类依据用户已确定的 10 个准备销售方向；具体 SKU、材料参数、价格和库存尚待供应链资料确认。

## 1. 一级商品分类

| Slug | 英文分类名 | 中文范围 |
|---|---|---|
| squishy-crafts | Squishy Crafts | DIY 硅胶捏捏乐材料包 |
| pottery-clay | Pottery & Clay | 空气干黏土陶艺套装 |
| crystal-beads | Crystal & Beads | 水晶疗愈串珠材料包 |
| crochet-kits | Crochet Kits | 钩针编织材料包 |
| candle-aroma | Candle & Aroma | 香薰蜡烛、石膏扩香石套装 |
| botanical-crafts | Botanical Crafts | 干花植物材料包 |
| textile-needlework | Textile & Needlework | Mini Tufting、戳戳绣套装 |
| painting-art | Painting & Art | 数字油画、流体肌理画套装 |
| zen-mindfulness | Zen & Mindfulness | 禅意磁力沙盘套装 |
| sound-ritual | Sound & Ritual | 音疗颂钵配件包 |

WooCommerce Product Category 用于商品所属分类。分类层级保持简单：10 个主分类；只有某分类 SKU 数量足够、确有导航价值时才增加二级分类。

## 2. 商品标签与属性

建议使用全站一致的属性，不要把筛选条件写成商品分类。

### 全局属性（WooCommerce Attributes）

| 属性 | Slug | 类型 | 示例 |
|---|---|---|---|
| Skill Level | `pa_skill_level` | 全局属性 | First Project、Beginner、Confident Beginner、Intermediate |
| Project Time | `pa_project_time` | 全局属性 | Under 30 min、30–60 min、1–2 hours、Multi-session |
| Main Material | `pa_main_material` | 全局属性 | Silicone、Air-dry Clay、Yarn、Wax、Dried Flowers |
| Kit Type | `pa_kit_type` | 全局属性 | Starter Kit、Complete Kit、Refill Kit、Accessory Kit |
| Occasion | `pa_occasion` | 全局属性 | Self-care、Gift、Date Night、Group Activity |
| Color / Style | `pa_style` | 按商品实际需要 | 仅在有可选变体时建立 |

注意：属性值必须基于供应商规格或实测。项目时间不确定时不填；“零基础友好”必须有实际教程和产品测试支持。

### 商品标签（Product Tags）

用于编辑性专题或跨分类集合，例如：
- beginner-friendly
- giftable
- mindful-making
- create-together
- seasonal
- refill

标签不能代替分类，也不要无限创建近义标签。

## 3. 商品类型与变体

- Simple Product：单一 SKU。
- Variable Product：颜色、款式、数量或套装规格确实不同且需要独立 SKU/库存时使用。
- Grouped Product：适用于相关商品组合展示，不代表自动打包折扣。
- Bundle：如需固定组合价、组合库存或套装 SKU，评估 WooCommerce 扩展后再实现；不要在核心插件中自行复制一套订单/库存逻辑。
- Refill / Add-on：可作为独立商品，通过关联商品展示。

每个变体应有独立 SKU、价格、库存策略及必要图片；不能只用文字选项模拟实际库存差异。

## 4. 商品信息字段清单

### 必填字段
- Product Name
- SKU
- Product Category
- Regular Price（正式销售前）
- Product Description
- Short Description
- Main Image
- Gallery Images
- Stock Status / Stock Management Policy
- Shipping Weight / Dimensions（物流计算需要时）
- Product Type
- Tax Status / Tax Class（由税务配置决定）

### 建议字段
- What You'll Create：成品是什么。
- What's Included：包装内材料及数量。
- Tools Needed：是否需要另备工具。
- Skill Level：难度等级。
- Estimated Project Time：预计制作时间。
- Tutorial Format：视频、图文或纸质说明。
- Material & Care：材质、护理与使用说明。
- Safety Notes：按产品属性提供安全警示。
- Finished Size：成品尺寸。
- Variation Guide：颜色、款式和套装差异。

这些字段先使用 WooCommerce 原生属性/产品短描述/长描述承载。只有确认需要独立筛选、模板展示或外部同步时，才开发自定义字段。不要在阶段 2 过早建立复杂 CPT。

## 5. 商品 SKU 命名建议

格式：`UWA-{CATEGORY}-{MODEL}-{VARIANT}`

示例（仅示范规则，不代表现有 SKU）：
- `UWA-CLAY-STARTER-01`
- `UWA-CROCHET-FLOWER-02`
- `UWA-CANDLE-SET-SAGE`

SKU 应稳定、唯一、可读；不把售价、库存数量或易变化的营销词写入 SKU。

## 6. 商品集合与首页货架

建议建立以下产品集合（可使用商品标签、手动精选或分类查询实现）：
- Featured Kits：初期首页精选，不冒称 Best Sellers。
- Best Sellers：产生足够真实订单后再启用。
- New Arrivals：按上架日期。
- Beginner Friendly：难度属性 + 教程条件同时满足。
- Gifts：礼品适用商品。
- Create Together：适合多人共同完成的商品。
- Under $50 / Under $100：以当前商品价格动态计算，货币由店铺设置决定。

## 7. 多币种与市场

- WooCommerce 店铺基础货币、结算货币和展示货币必须在支付方案确认后确定。
- 不要在商品内容里硬编码美元符号。
- 若启用多币种，明确汇率来源、价格舍入、税费和支付网关支持情况。
- 美国优先，但欧洲市场需额外核实 VAT、GPSR、产品安全和包装责任；东南亚按目标国家分别核实。
- 具体合规要求应在上线前按实际产品材料和销售国家审核。

## 8. 导入模板字段

后续批量导入建议至少包含：
`Type, SKU, Name, Published, Short description, Description, Regular price, Sale price, Categories, Tags, Images, Attribute 1 name, Attribute 1 value(s), Attribute 1 visible, Attribute 1 global, Stock status, Manage stock?, Weight, Length, Width, Height`

导入前先用 3–5 个真实 SKU 做试导入，核对图片、变体、库存和分类映射，再批量导入。
