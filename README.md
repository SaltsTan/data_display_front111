# park_frontend

基于 `Vue3` + `Vite6` 的智慧园区前端项目

## 技术栈

| 框架                                            | 说明                                               | 版本   |
| ----------------------------------------------- | -------------------------------------------------- | ------ |
| [Vue](https://staging-cn.vuejs.org/)            | 渐进式 JavaScript 框架                             | 3.3.4  |
| [Vite](https://cn.vitejs.dev//)                 | 前端开发与构建工具                                 | 4.4.11 |
| [Element Plus](https://element-plus.org/zh-CN/) | 基于 Vue 3，面向设计师和开发者的组件库             | 2.4.1  |
| [Pinia](https://pinia.vuejs.org/)               | 符合直觉的 Vue.js 状态管理库                       | 2.1.7  |
| [vue-router](https://router.vuejs.org/)         | Vue.js 的官方路由管理库                            | 4.2.5  |
| [Sass](https://sass-lang.com/guide/)            | CSS 预处理器                                       | 1.69.5 |
| [VueUse](https://www.vueusejs.com/)             | 基于 Vue 组合式 API 的实用工具集                   | 10.5.0 |
| [Axios](https://axios-http.com/)                | 用于浏览器和 Node.js 的基于 Promise 的 HTTP 请求库 | 1.6.0  |
| [UnoCSS](https://unocss.dev/)                   | 原子化CSS引擎                                      | 0.57.2 |
| [Eslint](https://eslint.org/)                   | 可配置的 JavaScript 检查器                         | 8.52.0 |

## 本地开发

```bash
# 安装 pnpm
npm install pnpm -g

# 设置镜像源(可忽略)
pnpm config set registry https://registry.npmmirror.com

# 安装依赖
pnpm install

# 启动运行
pnpm run dev
```

## 打包发布

```bash
# 项目打包
pnpm run build
```

## 代码提交


```bash
# 暂存所有工作区文件
git add .

# 暂存指定文件
git add <file>

# 提交代码
pnpm run commit

# 1、 选择你要提交的类型 : Use arrow keys or type to search
# 特性:     ✨  新增功能
# 修复:     🐛  修复缺陷
# 文档:     📝  文档变更(更新README文件，或者注释)
# 格式:     🌈  代码格式（空格、格式化、缺失的分号等）
# 重构:     🔄  代码重构（不修复错误也不添加特性的代码更改）
# 性能:     🚀  性能优化
# 测试:     🧪  添加疏漏测试或已有测试改动

# 2、 填写简短精炼的变更描述 : Infinity more chars allowed
# 测试

###--------------------------------------------------------###
# docs: :memo: 测试  # 最终的提交 commit 日志
###--------------------------------------------------------###

# 3、 是否提交或修改commit ? (Y/N)

# 推送代码到仓库
git push origin <分支名>
```
