# 腾讯云云托管部署

1. 在腾讯云 MySQL 实例中创建数据库，在目标库执行同目录的 [mysql.sql](mysql.sql)。为游戏创建数据库账号，授予这两个表的 SELECT、INSERT 和 UPDATE 权限。
2. 在云开发控制台选择「云函数 / 托管 → 云托管 → 服务管理 → 新建服务」。选择与 MySQL 实例连通的 VPC，使用数据库内网地址。
3. 选择代码库部署并授权访问 GitHub 私有仓库 `Alia0415/christmas-friend-quiz`。选择 `master` 分支，构建目录填仓库根目录，Dockerfile 填 `Dockerfile`。也可以上传完整源码压缩包。
4. 容器监听端口填 `8080`。如果需要选访问类型，选择 WEB 公网访问。部署时在控制台配置下表中的环境变量。

| 环境变量 | 值 |
| --- | --- |
| `MYSQL_HOST` | MySQL 实例的内网地址 |
| `MYSQL_PORT` | 实例的数据库端口，默认 `3306` |
| `MYSQL_DATABASE` | 第一步创建的数据库名 |
| `MYSQL_USER` | 游戏数据库账号 |
| `MYSQL_PASSWORD` | 游戏数据库账号的密码 |
| `MYSQL_SSL_CA` | 如果实例要求 TLS，填入实例提供的 PEM 格式 CA 证书内容 |

部署后用服务的 HTTPS 地址出一套题，再用无痕窗口打开邀请链接并答题。回到出题人页面确认成绩已进入排行榜。已有 Sites 问卷和成绩需要单独从 D1 迁移到 MySQL。

[腾讯云云托管配置](https://cloud.tencent.com/document/product/876/46901) · [访问腾讯云 MySQL](https://cloud.tencent.com/document/product/1243/49231)
