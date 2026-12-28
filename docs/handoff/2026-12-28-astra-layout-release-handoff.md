# 六语前端发布集成 · 2026-12-28

## 版本与范围

- 将用户确认的 `27b909bb07ffeef940eb62af58279126948a9d4c` 集成到 `dd94e9b5dfc04c3275ba90e7c536ba907f8fa1df`。分支为 `release/astra-layout-v2`，目标为 `main`。可用 `git log -1 --format=%H -- docs/handoff/2026-12-28-astra-layout-release-handoff.md` 查询交接提交。
- 对比候选，非 Markdown 文件逐项相同。保留主线 [#1](https://github.com/SeptYagu/gomoku-online/pull/1) 的项目规则和模板。[原候选交接](2026-12-28-astra-layout-v2-handoff.md)中的旧审查流程仅描述当时状态。
- 对比主线，棋规、引擎、服务端运行代码、持久化格式与依赖未变。布局、六语、客户端状态修复、测试夹具和烟测修订见[原候选交接](2026-12-28-astra-layout-v2-handoff.md)及[设计约定](../../DESIGN.md)。

## 验收与发布

- 原候选已按序通过 `npx tsc --noEmit`、`npm run lint`、`npm test`（36 套 373 项）和 `npm run build`（18 个页面）。原始布局、交互、问题复测和 20 项隔离验证结果见原候选交接。集成时按同一顺序重跑门禁，结果随发布 PR 记录。
- 有写入的联机、匹配、资料、对局和反馈测试仅使用显式指定的本机地址与独立临时存储。保留已批准的配色和现有账号、对局、消息边界。
- 集成前站点 `/api/version` 与英语页面均显示 `b7b44b9`。上一可用源码为 `b7b44b90904e1ea0b152e09cbd2191c8a6bbcb4a`，与 `dd94e9b` 的应用代码相同。如需回退，按正常审批流程还原本次界面合并，保留已合入的项目规则和业务数据。
- 本单在发布前随代码提交。合并以 GitHub 回执为准，部署以站点版本、页面和连接实测为准。[M3 公测计划](../M3_PUBLIC_TEST_PLAN.md)要求部署后另验两台 Windows 电脑、手机竖屏和真实掉线重连。集成环境只有 Linux 浏览器，不能据此签署真机结果。
