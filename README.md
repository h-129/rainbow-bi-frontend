# Rainbow BI - 数据可视化分析平台（前端）

## 项目简介

Rainbow BI 前端是一个基于 Vue 3 和 Vite 构建的商业智能（BI）数据可视化分析界面，配合 `rainbow-bi-backend` 后端服务，为用户提供文件上传、AI
智能数据分析与交互式图表展示功能。

## 技术栈

- **核心框架**: Vue 3（采用 `<script setup>` 组合式 API 语法）
- **构建工具**: Vite
- **UI 组件库**: Ant Design Vue
- **图表可视化**: ECharts（用于智能图表渲染与交互）
- **路由与状态管理**: Vue Router / Pinia（按项目实际使用保留）
- **网络请求**: Axios

## 功能特性

- **用户中心**: 支持用户注册、登录及权限校验
- **智能图表分析**: 上传 Excel / CSV 数据文件并输入分析目标，自动生成可视化图表与分析结论
- **异步分析队列**: 支持提交后台异步分析任务，实时查看生成状态
- **图表管理与展示**: 支持历史生成图表的检索、查看与响应式多端适配

## 项目结构

```text
rainbow-bi-frontend/
├── public/                        # 静态公共资源
├── src/
│   ├── api/                       # 后端接口请求封装
│   ├── assets/                    # 图片、样式等静态资源
│   ├── components/                # 通用业务与可视化组件
│   ├── router/                    # 路由配置
│   ├── views/                     # 页面视图（登录注册、图表分析、我的图表等）
│   ├── App.vue                    # 根组件
│   └── main.js                    # 应用入口文件
├── index.html                     # HTML 模板
├── package.json                   # 项目依赖与脚本配置
├── vite.config.js                 # Vite 构建与代理配置
├── LICENSE                        # 开源许可证（MIT）
└── README.md                      # 项目说明
```

## 环境要求

- Node.js 18+（推荐 LTS 版本）
- npm / pnpm / yarn 包管理工具

## 快速开始

### 1. 克隆项目

```bash
git clone [https://github.com/h-129/rainbow-bi-frontend.git](https://github.com/h-129/rainbow-bi-frontend.git)
cd rainbow-bi-frontend
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置后端接口地址

确保后端服务（`rainbow-bi-backend`）已启动（默认运行在 `http://localhost:8059/api`）。如需修改后端接口地址或跨域代理，请检查 `
vite.config.js` 或请求封装文件中的 `baseURL` 配置。

### 4. 启动开发服务器

```bash
npm run dev
```

启动成功后，在浏览器访问终端输出的地址（通常为 `http://localhost:5173`）即可开始使用。

### 5. 构建生产环境产物

```bash
npm run build
```

打包完成后，生成的静态资源位于 `dist/` 目录下，可直接部署至 Nginx 等 Web 服务器。

## 注意事项

- 启动前端页面前，请先确保后端服务及 MySQL、Redis、RabbitMQ 依赖中间件已正常运行。
- 生产环境部署使用 Nginx 时，若采用 Vue Router 的 History 模式，请记得配置 `try_files $uri$uri/ /index.html;` 以避免页面刷新出现
  404。

## 许可证

本项目采用 [MIT License](./LICENSE) 开源协议。
