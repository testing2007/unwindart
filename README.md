# Bememora

## 本地开发环境

在 Windows 11 的 Docker Desktop 中启用 WSL 2 引擎及 Ubuntu 集成，然后在 Ubuntu 中从仓库根目录运行：

```bash
cp -n docker/.env.example docker/.env
```

在 `docker/.env` 中为 `DB_PASSWORD` 和 `DB_ROOT_PASSWORD` 分别设置独立的本地密码。样板开启 WordPress 调试，Compose 在未设置 `WORDPRESS_DEBUG` 时默认为关闭，生产环境应设置为 `0`。

```bash
cd docker
docker compose config --quiet
docker compose up -d --wait
docker compose ps
```

在浏览器打开 <http://localhost:8080>，按 WordPress 安装向导创建本地站点与管理员。完成后访问 <http://localhost:8080/wp-admin/>，在「插件 → 安装插件」中搜索并启用 WooCommerce。Redis 已作为独立服务配置，缓存插件可后续接入。

## 日常操作

从 `docker/` 执行：

| 操作 | 命令 |
| --- | --- |
| 启动或应用配置变更 | `docker compose up -d --wait` |
| 停止 | `docker compose stop` |
| 重启 | `docker compose restart` |
| 查看日志 | `docker compose logs --tail=100 -f` |
| 验证安装页 | `curl -fsSL http://localhost:8080/wp-admin/install.php -o /tmp/bememora-install.html` |
| 检查 MariaDB | `docker compose exec mariadb healthcheck.sh --connect --innodb_initialized` |
| 检查 Redis | `docker compose exec redis redis-cli ping` |

MariaDB 数据和 WordPress 核心分别保存在命名卷中。WordPress 的 `wp-content` 映射到仓库，主题、插件及上传文件由 PHP-FPM 写入、由 Nginx 读取。Git 追踪项目自有的主题和插件目录。

## 配置文件

| 文件 | 作用 |
| --- | --- |
| `docker/docker-compose.yml` | 定义容器、卷、内部依赖、端口和健康检查 |
| `docker/.env.example` | 提供本地数据库和调试参数样板 |
| `docker/nginx/default.conf` | 提供静态文件、WordPress 路由和 FastCGI 转发 |
| `docker/php/uploads.ini` | 设置 PHP 的 64 MB 单文件上传限制及请求大小限制 |
| `.gitignore` | 排除本地环境变量与 WordPress 运行时生成的内容 |

## 项目目录

```text
bememora/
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
        │   └── bememora-core/
        │       ├── bememora-core.php
        │       ├── includes/
        │       └── modules/
        └── themes/
            └── bememora/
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
