# 圣诞默契局 🎄

把关于自己的十个小问题，变成送给朋友的一场圣诞默契挑战。

圣诞默契局是一款移动端优先的好友答题小游戏。出题人设置题目、四个选项和正确答案，生成邀请链接或圣诞二维码卡片。好友逐关答题后，可以查看分数、正确答案与排行榜，出题人也能查看每位好友的答题详情。

![圣诞默契局首页](docs/images/home.png)

## 功能

- **自定义挑战** — 每份问卷包含 10 道四选一，题目、选项和正确答案均可编辑。
- **70 道示例题** — 涵盖喜好、生活习惯、相处方式等，选择后自动填入题干与四个选项。
- **重复题拦截** — 标记其他关卡已使用的示例题，前后端校验重复题干。
- **逐关闯关** — 星星进度、飘雪、圣诞背景与揭晓成绩动画，支持减少动态效果的系统偏好。
- **分享邀请** — 复制答题链接、下载带二维码的邀请卡，在支持文件分享的浏览器里直接分享卡片。
- **成绩与排行榜** — 展示分数、正确率、逐题答案和排名，出题人可查看好友提交详情。
- **草稿与历史** — 当前浏览器保存出题草稿和「我的问卷」，通过出题人专属链接可在其他浏览器恢复入口。
- **背景音乐** — 可播放、暂停并记住开关偏好，浏览器限制自动播放时可通过点击启动。

## 界面预览

以下截图使用本地演示数据生成。邀请卡中的二维码指向本地演示地址，实际使用时请在自己的部署站点生成卡片。

<table>
  <tr>
    <th>布置挑战</th>
    <th>好友答题</th>
    <th>成绩与答案</th>
  </tr>
  <tr>
    <td align="center" valign="top"><img src="docs/images/editor.png" width="250" height="541" alt="手机端编辑题目、选项与正确答案"></td>
    <td align="center" valign="top"><img src="docs/images/play.png" width="250" height="541" alt="手机端逐关答题"></td>
    <td align="center" valign="top"><img src="docs/images/results-preview.png" width="250" height="541" alt="分数与逐题答案预览"></td>
  </tr>
</table>

<details>
<summary>查看完整成绩与排行榜</summary>

<p align="center">
  <img src="docs/images/results.png" width="390" alt="完整成绩、逐题答案和排行榜">
</p>

</details>

### 圣诞邀请卡

<p align="center">
  <img src="docs/images/invitation.png" width="360" alt="圣诞树与雪人主题二维码邀请卡">
</p>

## 使用流程

1. 输入昵称，选择示例题或自己编写题目，为每道题设置四个选项与正确答案。
2. 完成十道题后发布，保存自己的出题人专属链接。
3. 将好友答题链接或二维码卡片发给朋友。
4. 好友填写昵称并完成挑战，提交后查看正确率、正确答案与排行榜。
5. 出题人在「我的问卷」中打开成绩页，点击「刷新成绩」查看最新提交。

「我的问卷」依赖当前浏览器的本地存储。换设备、换浏览器或清理网页数据后，需要用完整的出题人专属链接恢复。专属链接包含成绩访问凭证，请由出题人自行保存。当前版本没有账号登录和跨设备自动同步。

## 本地运行

使用 **Node.js 24** 和 npm，与仓库的 Docker 运行环境保持一致。本地默认使用 SQLite，首次启动自动建表。

```bash
git clone https://github.com/Alia0415/christmas-friend-quiz.git
cd christmas-friend-quiz
npm ci
npm start
```

打开 <http://localhost:4173>。默认数据库文件为仓库根目录的 `quizzes.sqlite`，已加入 Git 忽略规则。

```bash
# 单独生成构建产物
npm run build
```

本地启动脚本会自动构建。可以通过 `PORT`、`QUIZ_HOST`、`QUIZ_DATABASE` 环境变量修改监听端口、地址和 SQLite 文件路径。例如在 PowerShell 中运行临时演示数据服务：

```powershell
$env:PORT = '4173'
$env:QUIZ_DATABASE = ':memory:'
npm start
```

内存数据库会在进程退出后清空。

## 部署与数据存储

项目包含服务端 API，需要同时运行后端与数据库。前端使用原生 HTML、CSS 和 JavaScript，后端基于 Web Request/Response API，通过 Node.js HTTP 服务运行。

| 场景 | 数据存储 | 配置入口 |
| --- | --- | --- |
| 本地开发 | SQLite | `scripts/local.mjs` 自动初始化 |
| 腾讯云 CloudBase 云托管 | 文档型数据库 | [CloudBase 部署步骤](deploy/cloudbase.md) |
| MySQL 环境 | MySQL | 先执行 [建表脚本](deploy/mysql.sql)，再配置连接变量 |

仓库提供 `Dockerfile`，容器使用 Node.js 24，监听 `0.0.0.0:8080`。腾讯云 Git 部署选择仓库根目录和 `Dockerfile`，服务端口填写 `8080`。

| 环境变量 | 用途 |
| --- | --- |
| `PORT` / `QUIZ_HOST` | HTTP 服务端口与监听地址 |
| `QUIZ_DATABASE` | 本地 SQLite 文件路径，支持 `:memory:` |
| `CLOUDBASE_ENV_ID` | CloudBase 环境 ID |
| `CLOUDBASE_REGION` | CloudBase 地域，可选 |
| `CLOUDBASE_APIKEY` | 服务端访问数据库的 API Key |
| `MYSQL_HOST` / `MYSQL_PORT` | MySQL 地址与端口，端口默认 `3306` |
| `MYSQL_DATABASE` / `MYSQL_USER` / `MYSQL_PASSWORD` | MySQL 数据库及连接凭证 |
| `MYSQL_SSL_CA` | MySQL TLS CA 证书，可选 |

生产模式在配置 `MYSQL_HOST` 时使用 MySQL，否则使用 CloudBase。密钥通过部署环境注入，配置好数据库后再启动容器。

## 项目使用量

CloudBase 中的 `christmas_quizzes` 集合记录成功发布的问卷，`christmas_submissions` 集合记录答题提交，可在云控制台查看和统计。

统计时使用「累计发布问卷数」与「累计答题提交人次」。同一人可以发布多份问卷、参与不同挑战，测试记录也会计入总数。准确的独立用户数需要额外的用户身份识别机制。

## 目录

```text
public/              页面、交互、样式、配乐与图片
src/worker.js        问卷、答题、答案复盘及排行榜 API
scripts/build.mjs    构建前端资源与服务端产物
scripts/local.mjs    Node.js HTTP 入口及本地 SQLite 适配
scripts/cloudbase.mjs CloudBase 文档数据库适配
scripts/mysql.mjs    MySQL 数据库适配
deploy/              云托管部署说明及 MySQL 建表脚本
drizzle/             SQLite 初始化结构
docs/images/         README 演示截图
```

## 配乐署名

网页配乐为 Kevin MacLeod（Incompetech）的 **Silent Night**，采用 [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) 许可。项目使用的版本经过音量调整和压缩。[音频来源](https://commons.wikimedia.org/wiki/File:Silent_Night_(ISRC_USUAN1100075).mp3)
