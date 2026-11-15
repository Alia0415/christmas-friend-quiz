# 腾讯云云托管部署

1. 在云托管所在的 CloudBase 环境中打开「文档型数据库 → 集合管理」。点击「+」，创建 `christmas_quizzes` 和 `christmas_submissions`。两者都选「仅管理员可读写」。游戏后端通过服务端凭证访问数据库。
2. 打开「云托管 → 服务管理」，选择现有的游戏服务或新建服务。代码源选择 GitHub 的 `Alia0415/christmas-friend-quiz`，分支选 `master`，构建目录选仓库根目录，Dockerfile 路径填 `Dockerfile`。服务端口填 `8080`，访问类型选择 WEB 公网访问。
3. 在「环境变量设置」添加 `CLOUDBASE_ENV_ID`，值复制环境概览的「环境 ID」。如果环境位于非默认地域，可添加 `CLOUDBASE_REGION`，值填写环境的地域代码。
4. 打开同一页的「API Key 设置」，选择同一环境的服务端 API Key，确保它以 `CLOUDBASE_APIKEY` 注入容器，并且具备文档数据库读写权限。如果界面要求手动添加变量，在控制台中填写 `CLOUDBASE_APIKEY`。请将密钥保存在云托管配置里。
5. 保存并部署。使用云托管 HTTPS 地址建一个测试问卷，用无痕窗口打开邀请链接并提交，再回出题人页面查看排行榜。

旧站的 D1 问卷和答题记录需要另行迁移。

[云托管配置](https://cloud.tencent.com/document/product/876/46901) · [云托管访问 CloudBase 数据库](https://docs.cloudbase.net/en/ai/cloudbase-ai-toolkit/prompts/cloudrun-development)
