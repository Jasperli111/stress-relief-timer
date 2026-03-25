# 打工人情绪补给站

一个纯前端、纯本地配置的可爱风减压网页。

项目没有后端、没有数据库、没有登录，所有用户配置都只保存在各自浏览器的 `localStorage`。因此它天然适合：

- 静态站点部署
- 多平台镜像部署
- 国内外双线路访问

## 特点

- React + Vite + Tailwind CSS
- 无后端、无登录、无数据库
- 所有设置只保存在浏览器 `localStorage`
- 同一网址下，不同用户彼此独立保存自己的上下班时间、薪资和偏好
- 实时显示下班倒计时、已工作时长、距离周五、今日收入、发薪日和节假日
- 支持奶油主题 / 粉色主题切换
- 自带可点击的小玩偶互动

## 本地运行

```bash
npm install
npm run dev
```

默认开发地址通常是：

```bash
http://localhost:5173
```

生产构建：

```bash
npm run build
```

## 当前线上地址

- Vercel：`https://stress-relief-timer.vercel.app`

## 配置持久化说明

React 版配置保存在浏览器本地 `localStorage`，当前使用的 key：

```text
stress-relief-timer:user-settings:v1
```

这意味着：

- 配置不会上传到服务器
- 同一网址下，不同用户 / 不同浏览器 / 不同设备会各自保存自己的设置
- 即使站点同时部署到 Vercel、GitHub Pages、EdgeOne Pages，只要访问域名不同，每个域名下也会拥有各自独立的本地配置

## 静态部署方案

### 1. Vercel

项目已包含 [vercel.json](/e:/VS%20Code/stress-relief-timer/vercel.json)，可直接部署：

```bash
npx vercel --prod --yes
```

### 2. 免费国内镜像：Tencent EdgeOne Pages

这是目前更推荐的免费国内镜像方案。

官方文档：
- https://cloud.tencent.com/document/product/1552/119338

这个项目不需要任何服务端能力，所以非常适合直接部署成 EdgeOne Pages 静态站点。

#### EdgeOne Pages 控制台逐项填写清单

创建项目时按下面填写：

- Import Type：`Import Git Repository`
- Git Provider：`GitHub`
- Repository：选择你的项目仓库
- Project Name：`stress-relief-timer-cn` 或你喜欢的名字
- Framework Preset：`Vite`
- Root Directory：仓库根目录 `/`
- Install Command：`npm install`
- Build Command：`npm run build`
- Output Directory：`dist`
- Node Version：`22` 或控制台默认的较新 LTS 版本
- Environment Variables：留空

创建后检查：

- Production Branch：`main`
- Auto Deploy：开启
- Custom Domain：后续再绑定

推荐部署步骤：

1. 把仓库推到 GitHub
2. 在 EdgeOne Pages 里连接 GitHub 仓库
3. 按上面的参数创建项目
4. 部署完成后拿到一个国内访问更友好的镜像地址

### 3. 免费兜底镜像：GitHub Pages

项目已包含 GitHub Pages 自动部署工作流：[deploy-pages.yml](/e:/VS%20Code/stress-relief-timer/.github/workflows/deploy-pages.yml)

官方文档：

- https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

使用方式：

1. 将项目推送到 GitHub 仓库
2. 打开仓库 `Settings > Pages`
3. Source 选择 `GitHub Actions`
4. 推送到 `main` 分支后会自动构建并发布

如果仓库名不是 `用户名.github.io`，Vite 会自动使用仓库名作为子路径构建，所以不需要你手改 `base`

## 推荐部署组合

如果你想兼顾海外和国内访问，建议这样配：

- 主站：Vercel
- 国内镜像：EdgeOne Pages
- 免费兜底：GitHub Pages

这个项目没有后端状态，不存在多地部署的数据一致性问题，因为用户设置始终只保存在访问者自己的浏览器里。

## 国内镜像专用自定义域名方案

如果你希望国内访问更稳，建议单独准备一个“国内镜像专用域名”或子域名，不要和 Vercel 主站混用。

推荐结构：

- 主站：`app.example.com` -> Vercel
- 国内镜像：`cn.example.com` -> EdgeOne Pages
- 备用：`gh.example.com` -> GitHub Pages

这样做的好处：

- 海外和国内线路可以独立切换
- 出问题时容易回滚
- 不会影响主站现有访问
- 以后加 CDN、备案、WAF 都更清晰

建议优先使用子域名，而不是直接把根域名切到国内镜像。

### 如果你暂时没有备案

建议先这样：

- Vercel 继续用主站
- EdgeOne Pages 先用平台分配域名测试
- 等你确认国内访问效果后，再决定是否绑定正式域名

### 如果你后续要做正式国内访问

建议这样：

1. 准备一个正式域名，例如 `example.com`
2. 海外主站使用 `app.example.com`
3. 国内镜像使用 `cn.example.com`
4. 如果未来接入中国内地更深层的 CDN / 云厂商加速，再视平台要求处理备案

## GitHub 推送与发布

### 已完成

- 项目已支持 GitHub Pages 自动部署
- 项目已支持 EdgeOne Pages 直接读取仓库并构建

### 还差什么

要帮你直接推送到 GitHub，还需要一个远程仓库地址，或者你告诉我仓库名并在本机完成 GitHub 登录。

如果你已经创建好仓库，后续最短命令是：

```bash
git init
git add .
git commit -m "feat: add stress relief timer app"
git branch -M main
git remote add origin <你的 GitHub 仓库地址>
git push -u origin main
```

推上去后：

1. 打开 GitHub 仓库 `Settings > Pages`
2. Source 选 `GitHub Actions`
3. 等待工作流完成
4. GitHub Pages 地址通常会是：
   `https://<你的用户名>.github.io/<仓库名>/`

## 默认配置

- 上班时间：`09:30`
- 下班时间：`18:30`
- 午休时长：`60` 分钟
- 月薪：`12000`
- 每月平均工作日：`21.75`
- 每日工时：`8`
- 发薪日：`15`
- 显示节假日模块：`开启`
- 默认主题：`奶油主题`

## 项目结构

```text
src/
  components/
    CountdownCard.jsx
    MascotWidget.jsx
    SettingsPanel.jsx
    StatCard.jsx
  data/
    holidays.js
  hooks/
    useWorkStats.js
  utils/
    storage.js
    time.js
  App.jsx
  index.css
  main.jsx
```

## 说明

- 午休扣除逻辑为“班次中段自动扣除”，当前版本不单独配置午休开始时间
- 节假日使用本地静态数据，适合纯静态部署和纯本地使用
- 单文件版见 [standalone.html](/e:/VS%20Code/stress-relief-timer/standalone.html)
