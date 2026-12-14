# 智慧农业综合管理平台（V1）前端工程

Vite 6 + Vue 3 前端工程，对应实训模块 2「项目架构设计与工程初始化」。
工程规范与目录结构在模块 2 落地，页面实现在后续模块陆续补齐：当前 33 个页面已全部实现，并已接入后端 BFF 契约层，本地联调走真实接口。

## 在线预览

| 项目       | 值                                                         |
| ---------- | ---------------------------------------------------------- |
| 线上地址   | <https://2522081904.github.io/SAMP-zhihuinongye/>          |
| 仓库       | `2522081904/SAMP-zhihuinongye`（GitHub Pages 项目站点）    |
| 部署基路径 | `/SAMP-zhihuinongye/`（由构建期环境变量 `VITE_BASE` 注入） |

> **这个线上站只是静态演示，不是项目的正式运行形态。**
> 正式运行以本地前后端联调为准：前端 `npm run dev` + 后端 `samp-server`（Spring Boot 3.2.5）+ MySQL，接口经 BFF 前缀 `/api/bff/v1` 由 Vite 代理转发到后端 8080 端口；JWT 鉴权、按钮级权限、限流、幂等这些行为只在那套环境里真实生效。线上站为纯前端 mock，数据在浏览器里生成，没有任何后端。

运行说明：

- **数据由前端本地提供**：静态站用 `VITE_USE_MOCK=true`，接口由 `src/mock/` 拦截，无需后端服务即可运行。
- **静态托管的登录仅为前端门槛，非服务端认证**：守卫只做路由层拦截，改动浏览器本地存储即可绕过，不能当作安全边界。真实认证见后端仓库 `2522081904/samp-server` 的本地部署说明。
- 未登录直接访问业务页（例如 `https://2522081904.github.io/SAMP-zhihuinongye/iot/env`）会被拦到登录页，登录成功后自动跳回原地址。
- 消费者扫码页 `/trace/scan` 按需求允许匿名访问。

部署相关说明：

- GitHub Pages 项目站点挂在 `/SAMP-zhihuinongye/` 下，构建时用 `VITE_BASE=/SAMP-zhihuinongye/` 注入基路径；本地 `npm run dev` 与不带变量的 `npm run build` 仍以 `/` 为基路径。
- `npm run build` 末尾会执行 `scripts/postbuild.mjs`：把 `dist/index.html` 复制为 `dist/404.html`（SPA 深链接刷新时由 Pages 回退到应用入口），并写出 `dist/.nojekyll`（关闭 Jekyll，避免下划线开头的资源目录被忽略）。
- 部署流水线为 `.github/workflows/deploy.yml`：push 到 `main` 或手动触发，`actions/configure-pages@v5` 带 `enablement: true`，仓库尚未开启 Pages 时由工作流自动开启。

## 技术栈

| 分类     | 选型                                                                          |
| -------- | ----------------------------------------------------------------------------- |
| 构建工具 | Vite 6                                                                        |
| 框架     | Vue 3（组合式 API，`<script setup>`，JS + JSDoc，不使用 TypeScript）          |
| 路由     | vue-router 4（history 模式）                                                  |
| 状态管理 | Pinia 2                                                                       |
| 组件库   | Element Plus 2（`unplugin-vue-components` + `unplugin-auto-import` 按需引入） |
| 样式     | Sass（`sass`），SCSS 变量通过 Vite 全局注入                                   |
| 请求     | axios 1                                                                       |
| 代码规范 | ESLint 9（flat config）+ eslint-plugin-vue + Prettier 3                       |

## 常用命令

```bash
npm install          # 安装依赖
npm run dev          # 启动开发服务器，默认 http://127.0.0.1:5173
npm run build        # 生产构建，产物输出到 dist/
npm run preview      # 本地预览构建产物
npm run lint         # ESLint 检查（--max-warnings 0，不允许 warning）
npm run smoke        # 冒烟自检：node scripts/mock-smoke.mjs，逐条校验 A01–A30 的 mock 响应
npm run format       # Prettier 格式化全部文件
npm run format:check # Prettier 校验（不修改文件）
node scripts/dump_spec.mjs [输出路径] # 用 mock adapter 探测 A01–A30 的响应形状，导出接口契约快照；缺省写 spec.json 到当前目录，输出文件不入库
```

## 目录结构

```
agri-web/
├─ .env.development        # 开发环境变量（BFF 前缀 / 上传地址 / mock 开关 / 代理目标）
├─ .env.production         # 生产环境变量
├─ .editorconfig           # 编辑器统一：utf-8 / LF / 2 空格 / 去尾空格
├─ .prettierrc.json        # Prettier 规则
├─ eslint.config.js        # ESLint 9 flat config
├─ jsconfig.json           # @ 指向 src 的编辑器路径提示
├─ index.html              # 单页入口，挂载点 #app
├─ vite.config.js          # 别名 / 代理 / 按需引入 / 分包
├─ public/favicon.svg
├─ scripts/                # 构建与自检脚本：postbuild / mock-smoke / dump_spec / gen-password-seeds
└─ src/
   ├─ main.js              # 应用入口：挂载 Pinia、Router、全局指令与样式
   ├─ App.vue              # 根组件：Element Plus 中文语言包 + 路由出口
   ├─ api/                 # 接口层，共 434 行
   │  ├─ request.js        # axios 实例与统一响应拦截
   │  └─ modules/          # 13 个文件、68 个导出函数，按业务域拆分
   ├─ assets/styles/       # variables.scss / reset.scss / index.scss
   ├─ components/          # 9 个通用组件：AgriChart / AgriEmpty / AgriFormDialog /
   │                       #   AgriMobileEntry / AgriPageHeader / AgriSearchBar /
   │                       #   AgriStatCard / AgriStatusTag / AgriTable
   ├─ composables/         # usePagination / useTable
   ├─ constants/           # permissions.js：权限码与角色的静态定义
   ├─ directives/          # permission.js：v-perm 按钮级权限
   ├─ layouts/             # DefaultLayout（PC 侧边菜单 + 顶栏）/ MobileLayout（底部 tab）
   ├─ mock/                # 5,558 行本地数据层：adapter / db / handlers / persist
   ├─ router/              # index.js 总装 + menu.js 菜单生成 + modules/ 按模块拆分路由
   ├─ store/               # index.js（createPinia）+ modules/（app/user/iot/farm/alert）
   ├─ utils/               # session.js：登录令牌与有效期读写
   ├─ views/               # PC 管理端页面（P001–P030）+ Profile / NotFound / Forbidden
   └─ views-m/             # 移动端与消费者端页面（M001–M003）
```

src 下共 48 个 `.vue` 文件：33 个页面 + 9 个通用组件 + 2 个布局 + `App.vue`，合计 37,853 行。

## 路由与页面约定

- PC 页面统一挂 `DefaultLayout`，移动端页面挂 `MobileLayout`，`/login` 独立无布局。
- 每条路由的 `meta` 携带 `{ title, pageId, module }`，`router.beforeEach` 用它设置 `document.title`。
- 侧边菜单由 `src/router/modules/*.js` 的 PC 路由按 `meta.module` 自动聚合（`src/router/menu.js`），新增页面只需新增路由，不必改菜单。
- 模块名以页面清单为准，共 9 个 PC 模块（`登录与鉴权` 只有 P001，走独立布局、不进菜单）：
  `物联网感知监测`（P002–P006、P013）→ `远程智能控制`（P007–P009）→ `数据中心与AI分析`（P010–P012）→ `GIS地理信息`（P014、P024）→ `生产农事管理`（P015–P020）→ `质量安全溯源`（P021–P023）→ `告警消息中心`（P025、P026）→ `产销对接与订单`（P027、P028）→ `系统后台管理`（P029、P030）。
- 菜单实测为 9 个分组、29 个菜单项；分组顺序在 `src/router/menu.js` 的 `MODULE_ORDER` 中固定，组内按页面编号排序。
- `/` 重定向到 `/iot/env`（按登录用户权限取第一个可访问页面），未匹配路径落到 `src/views/NotFound.vue`。

| 编号 | 页面                     | 路由                     | 所属模块         |
| ---- | ------------------------ | ------------------------ | ---------------- |
| P001 | 登录页                   | `/login`                 | 登录与鉴权       |
| P002 | 环境数据监测页           | `/iot/env`               | 物联网感知监测   |
| P003 | 设备详情页               | `/iot/devices/detail`    | 物联网感知监测   |
| P004 | 历史数据与趋势分析页     | `/iot/history`           | 物联网感知监测   |
| P005 | 设备总览页               | `/iot/devices`           | 物联网感知监测   |
| P006 | 设备巡检与离线排查页     | `/iot/patrol`            | 物联网感知监测   |
| P007 | 远程控制页               | `/iot/control`           | 远程智能控制     |
| P008 | 策略联动配置页           | `/iot/strategy`          | 远程智能控制     |
| P009 | 控制日志页               | `/iot/control/log`       | 远程智能控制     |
| P010 | 数据分析总览页           | `/analysis/overview`     | 数据中心与AI分析 |
| P011 | 报表中心页               | `/reports`               | 数据中心与AI分析 |
| P012 | 长势与病虫害识别页       | `/analysis/ai`           | 数据中心与AI分析 |
| P013 | 视频监控页               | `/iot/video`             | 物联网感知监测   |
| P014 | GIS 地图总览与地块绘制页 | `/gis/map`               | GIS地理信息      |
| P015 | 农事计划管理页           | `/farm/plans`            | 生产农事管理     |
| P016 | 农事工单与打卡审核页     | `/farm/tasks`            | 生产农事管理     |
| P017 | 农资档案与领用申请页     | `/farm/inputs`           | 生产农事管理     |
| P018 | 农资出库与投入品台账页   | `/farm/inputs/ledger`    | 生产农事管理     |
| P019 | 库存与低库存预警页       | `/farm/inputs/inventory` | 生产农事管理     |
| P020 | 采收批次登记页           | `/farm/harvest`          | 生产农事管理     |
| P021 | 溯源批次与二维码生成页   | `/trace/batches`         | 质量安全溯源     |
| P022 | 溯源信息编辑与扫码预览页 | `/trace/edit`            | 质量安全溯源     |
| P023 | 检测报告与送检管理页     | `/trace/lab`             | 质量安全溯源     |
| P024 | GIS 空间统计与图层管理页 | `/gis/stats`             | GIS地理信息      |
| P025 | 告警列表页               | `/iot/alerts`            | 告警消息中心     |
| P026 | 告警处置与统计分析页     | `/iot/alerts/handle`     | 告警消息中心     |
| P027 | 订单管理页               | `/commerce/orders`       | 产销对接与订单   |
| P028 | 商品与客户档案页         | `/commerce/products`     | 产销对接与订单   |
| P029 | 用户与角色管理页         | `/system/users`          | 系统后台管理     |
| P030 | 权限配置与接口对接页     | `/system/perm`           | 系统后台管理     |
| M001 | 移动端工作台             | `/m/home`                | 农户移动端       |
| M002 | 农事打卡上传页           | `/m/checkin`             | 农户移动端       |
| M003 | 扫码溯源查询页           | `/trace/scan`            | 质量安全溯源     |

另有 `src/views/Profile.vue`（路由 `/profile`，见 `src/router/modules/system.js`）为登录用户的个人信息自助页，所有角色都可访问、`meta.menu: false` 不进菜单，不计入上表 33 个业务页面。

## 403 与权限

- 权限集合来自 `GET /api/bff/v1/auth/me` 返回的 `permissions` 数组，存于 `src/store/modules/user.js` 的 `profile.permissions`（`const permissions = computed(() => profile.value?.permissions || [])`）。
- 通配符 `'*'` 由后端按角色下发，只有管理员拿到：后端 `web/support/FrontPerms.java` 中 `WILDCARD = "*"`，四个角色硬映射为 ADMIN `["*"]`、OPS 12 个权限码、FARMER 19 个、SUPERVISOR 8 个。前端不再自带全量权限。
- `userStore.hasPerm(code)` 是唯一的权限判断入口：集合含 `'*'` 时一律放行，否则按权限码精确匹配。
- 菜单级拦截：`src/router/menu.js` 的 `buildMenuGroups(pcRoutes, hasPerm)` 按 `route.meta.perm` 过滤，没有权限的路由不进侧边栏。
- 路由级拦截：`src/router/index.js` 的 `beforeEach` 第二关检查 `to.meta.perm`，无权限时跳转 `{ path: '/403', query: { from: to.fullPath } }`；给敏感路由加 `meta: { perm: 'system:user:list' }` 即自动生效。
- 按钮级拦截：`v-perm="'iot:control'"` 指令（`src/directives/permission.js`）在无权限时移除元素。
- `/403` 页面为 `src/views/Forbidden.vue`，`meta.menu: false` 不进菜单，页面提供「返回工作台」按钮；它属于错误页，不计入 33 个业务页面。

## 接口与鉴权约定

- `src/api/request.js` 统一 baseURL 为 `VITE_API_BASE_URL`，开发期为 `/api/bff/v1`；请求头自动带 `Authorization: Bearer <token>`，token 存于 `localStorage` 的 `agri_token`。
- 后端统一响应体为 `{ code, message, data, requestId, timestamp }`：`code === 0` 时拦截器直接返回 `data`；非 0 时用 `ElMessage.error` 提示并 `reject`；`code === 40101`（登录态失效）清除 token 并跳转 `/login`。
- 接口层 `src/api/` 共 434 行，`src/api/modules/` 下 13 个文件、68 个导出函数，与后端 BFF 的 68 个端点逐一对齐：

| 模块文件      | 导出函数 | 覆盖内容                     |
| ------------- | -------- | ---------------------------- |
| `alarm.js`    | 5        | 告警列表、统计与处置         |
| `analysis.js` | 5        | 分析总览、AI 诊断、报表      |
| `auth.js`     | 3        | 登录、当前用户、退出         |
| `ctl.js`      | 8        | 远程控制、策略、日志、安全锁 |
| `farm.js`     | 7        | 农事计划、记录、工单         |
| `gis.js`      | 4        | 地块、边界、空间统计         |
| `harvest.js`  | 2        | 采收批次                     |
| `iot.js`      | 4        | 设备、实时数据、历史数据     |
| `open.js`     | 3        | 消费者扫码等匿名接口         |
| `supply.js`   | 5        | 库存、投入品台账、统计       |
| `system.js`   | 6        | 用户、角色、权限             |
| `trace.js`    | 7        | 溯源码、溯源信息、检测报告   |
| `trade.js`    | 9        | 订单、商品、客户             |

- 会话有效期由 `src/utils/session.js` 统一管理：同时写入 `agri_token` 与 `agri_token_expires_at` 两个键，`DEFAULT_EXPIRES_IN = 7200`（2 小时），登录接口 A01 返回 `expiresIn` 时以其为准；读取时过期即清理，并把 `sessionExpired` 置位供登录页提示「登录已过期，请重新登录」。
- 本地联调顺序：先起后端 `samp-server`（Spring Boot 3.2.5，端口 8080）与 MySQL（端口 3307，库名 `samp`），确认 `.env.development` 中 `VITE_USE_MOCK=false`，再 `npm run dev`（5173）。开发期 `/api` 由 Vite 代理到 `VITE_PROXY_TARGET`（默认 `http://127.0.0.1:8080`）。
- 上传接口走 `VITE_UPLOAD_URL`（开发期 `/api/bff/v1/files/upload`），与业务接口同一 BFF 前缀。

## 构建产物

`npm run build` 输出到 `dist/`，其中 `vendor` chunk 收纳 vue / vue-router / pinia，`element-plus` chunk 单独拆出，页面代码按路由懒加载分片，便于浏览器长期缓存。
