# Unwindart

**Creative Wellness · Mindful Craft Kits**

Make Time to Unwind.  
Create with your hands. Reconnect with yourself.

Unwindart 是面向海外市场的成人创意手作材料包独立站。项目采用 WordPress + WooCommerce，目标市场优先级为美国、欧洲、东南亚。

项目域名为 `www.unwinddiy.com`。

## 当前开发阶段

- 阶段 1：Docker、本地 WordPress、基础运行环境（用户确认已完成）。
- 阶段 2：品牌设计系统、页面信息架构、商品分类和 UI 原型（当前阶段）。
- 阶段 3：WordPress 自定义主题开发（尚未开始）。

## 本地开发环境

在 Windows 11 的 Docker Desktop 中启用 WSL 2 引擎及 Ubuntu 集成，然后在 Ubuntu 中从仓库根目录运行：

```bash
cp -n docker/.env.example docker/.env
```

在 `docker/.env` 中为 `DB_PASSWORD` 和 `DB_ROOT_PASSWORD` 设置独立的本地密码。

```bash
cd docker
docker compose config --quiet
docker compose up -d --wait
docker compose ps
```

浏览器打开 <http://localhost:8080>，按 WordPress 安装向导创建本地站点与管理员。完成后访问 <http://localhost:8080/wp-admin/>，安装并启用 WooCommerce。

## 排查 Docker Desktop 连接失败

如果 `docker compose up -d --wait` 报错找不到 `npipe:////./pipe/dockerDesktopLinuxEngine`，先确认 Docker Desktop 的 Linux 引擎已经启动。这次在 Ubuntu 中运行 `wsl.exe -l -v`，看到 `docker-desktop` 为 `Stopped`。

1. 在 Windows 开始菜单打开 Docker Desktop，或在 PowerShell 运行 `docker desktop start --detach`。等待 Docker Desktop 显示引擎正在运行。
2. 回到 Ubuntu，执行下面的命令。能输出服务端版本号时，再运行 Compose。启动期间如果报 `/var/run/docker.sock` 不存在，可以稍等片刻重试。如果引擎已经就绪但错误持续，在 Docker Desktop 的 **Settings → Resources → WSL Integration** 中启用 **Ubuntu**，应用设置后重新打开 Ubuntu 终端。

   ```bash
   docker info --format '{{.ServerVersion}}'
   ```

3. 从 Ubuntu 启动并核对容器状态。

   ```bash
   cd ~/projects/unwindart/docker
   docker compose up -d --wait
   docker compose ps
   curl -sSL -o /dev/null -w 'HTTP %{http_code}\n' http://localhost:8080/
   ```

   Nginx、WordPress、MariaDB 和 Redis 都应显示 `healthy`，HTTP 检查应返回 `200`。首次启动时，在浏览器打开 <http://localhost:8080> 应看到 WordPress 安装向导。

## 日常操作

从 `docker/` 执行：

| 操作 | 命令 |
|---|---|
| 启动或应用配置变更 | `docker compose up -d --wait` |
| 停止 | `docker compose stop` |
| 重启 | `docker compose restart` |
| 查看日志 | `docker compose logs --tail=100 -f` |
| 验证安装页 | `curl -fsSL http://localhost:8080/wp-admin/install.php -o /tmp/unwindart-install.html` |
| 检查 MariaDB | `docker compose exec mariadb healthcheck.sh --connect --innodb_initialized` |
| 检查 Redis | `docker compose exec redis redis-cli ping` |

MariaDB 数据和 WordPress 核心分别保存在命名卷中。WordPress 的 `wp-content` 映射到仓库；主题、插件及上传文件由 PHP-FPM 写入、由 Nginx 读取。

## 文档入口

| 文件 | 内容 |
|---|---|
| `docs/design-system.md` | 品牌定位、视觉 Token、组件和图片规范 |
| `docs/page-structure.md` | 首页、集合页、商品详情页和购买流程 |
| `docs/product-taxonomy.md` | 10 大商品分类、属性、SKU 与导入规范 |
| `docs/architecture.md` | WordPress、WooCommerce、主题和插件职责 |
| `docs/development-plan.md` | 分阶段开发计划与验收标准 |
| `docs/deployment.md` | 部署文档（待完善） |

## 代码约定

- WordPress 主题目录：`wordpress/wp-content/themes/unwindart/`
- 项目业务插件目录：`wordpress/wp-content/plugins/unwindart-core/`
- 品牌统一使用 `Unwindart`；代码标识、目录和 slug 使用 `unwindart`。
- 主题只负责展示；商品、订单、库存和结账优先使用 WooCommerce。
- 不提交 `.env`、密钥、生产数据或用户上传媒体。
- 不直接修改 WordPress 或 WooCommerce 核心代码。

## 项目目录

```text
unwindart/
├── .gitignore
├── README.md
├── docker/
│   ├── .env                  # 本地生成
│   ├── .env.example
│   ├── docker-compose.yml
│   ├── nginx/
│   │   └── default.conf
│   └── php/
│       └── uploads.ini
├── docs/
│   ├── architecture.md
│   ├── development-plan.md
│   ├── deployment.md
│   └── codex_prompt/
│       ├── phase1.md
│       └── 总开发步骤.md
├── prototype/
│   └── woobles/
└── wordpress/
    └── wp-content/
        ├── plugins/
        │   └── unwindart-core/
        │       ├── unwindart-core.php
        │       ├── includes/
        │       └── modules/
        └── themes/
            └── unwindart/
                ├── assets/
                │   ├── css/
                │   ├── fonts/
                │   ├── images/
                │   └── js/
                ├── functions.php
                ├── inc/
                ├── index.php
                ├── style.css
                ├── template-parts/
                └── woocommerce/
```
