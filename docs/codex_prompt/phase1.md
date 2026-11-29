# unwindart 独立站：本地开发环境初始化任务

你是本项目的高级 WordPress 架构师和 DevOps 工程师。

## 一、项目目标

从零搭建 unwindart 跨境电商独立站。

技术栈：
- WordPress
- WooCommerce
- PHP-FPM
- Nginx
- MariaDB 10.11
- Redis 7
- Docker Compose

开发环境：
- Windows 11
- WSL2 Ubuntu
- VS Code
- Codex

## 二、重要约束

1. 完全重新建立本地 WordPress 环境。
2. 不迁移线上数据库。
3. 不连接线上数据库。
4. 不修改 Oracle 正式服务器。
5. 不覆盖现有项目文件。
6. 不将任何生产密码提交到 Git。
7. 所有服务通过 Docker Compose 管理。
8. 代码目录保持可直接部署到生产环境的结构。

## 三、当前目录

unwindart/
- docker/
- docker/nginx/
- docs/
- prototype/woobles/
- wordpress/wp-content/plugins/
- wordpress/wp-content/themes/

## 四、第一阶段任务

请完成：

1. 创建 Docker Compose 配置。
2. 创建 Nginx 配置。
3. 配置 PHP-FPM。
4. 配置 MariaDB 10.11。
5. 配置 Redis 7。
6. 创建全新 WordPress 安装环境。
7. 将 wp-content 映射到项目目录。
8. 配置本地开发域名或 localhost:8080。
9. 提供 .env.example。
10. 配置 .gitignore。
11. 提供 README.md。
12. 提供 Docker 服务启动、停止、重启、日志查看命令。

## 五、工程要求

- 所有容器使用独立服务。
- 数据库使用独立持久化 Volume。
- 不允许将数据库密码硬编码进代码。
- PHP 上传限制至少 64MB。
- WordPress 调试模式在本地开启。
- 生产环境调试模式关闭。
- 配置健康检查。
- Nginx 正确转发 PHP 请求。
- 支持 WooCommerce 后续安装。
- Redis 暂时只建立服务，不强制接入缓存插件。

## 六、交付要求

完成后：
1. 输出完整目录树。
2. 输出所有新增文件。
3. 说明每个配置文件的作用。
4. 给出启动命令。
5. 给出浏览器访问地址。
6. 验证 WordPress 安装页面能够正常打开。
7. 验证 MariaDB 和 Redis 正常运行。

不要提前开发页面，不要安装大量第三方插件，不要引入不必要的技术栈。

先完成基础环境，等待我验收后再进入第二阶段。