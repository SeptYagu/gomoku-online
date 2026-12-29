# 主线发布与线上版本核验 · 2026-12-29 UTC

## 已核实的版本

- [PR #2](https://github.com/SeptYagu/gomoku-online/pull/2) 于 2026-12-28 23:12:26 UTC 合入 `main`，提交为 `4b87970895c25b0a862ff44c60c415819e362236`。GitHub 合并预览、已验证的 `9a87d93` 和合并结果都指向树 `d7bf959031e9d33a5d5ec5702b32b36e185f9991`。
- 对比已确认的 `27b909b`，只有项目规则与交接文档不同。主线依次通过 `npx tsc --noEmit`、`npm run lint`、`npm test`（36 套 373 项）和 `npm run build`（18/18）。同一棵树的 19 个烟测与 `verify:online` 均在独立本机环境通过。Chromium、Firefox、WebKit 的宽窄屏各验证 225 个落点，未发现错位。
- 合并后 90 秒、180 秒、10 分钟及 Windows 独立网络复核均见旧版 `b7b44b9`。2026-12-29 02:01 UTC 版本接口仍相同。英语页保留旧页头和 225 个棋盘交点，旧版样式表未包含新界面选择器。生产发布未获确认。
- GitHub 主线活动中，`b7b44b9` 记录为 `push`，`dd94e9b` 和 `4b87970` 为 `pr_merge`。该差异本身不足以证明触发器故障。仓库未列出 Actions 工作流或平台部署回执，无法据此断定站外构建是否执行。

## 原流程复核

1. 仅更新本次交接记录，按标准门禁验证后以普通快进推送同步主线。用 `git ls-remote --heads origin refs/heads/main` 核实目标。确认后续提交与 `4b87970` 间的差异仅含文档。
2. 按[公测计划](../M3_PUBLIC_TEST_PLAN.md)等待 90 秒，使用 HTTPS 验证。线上预期版本应取实际推送的主线提交，构建时显式版本变量优先于 Git 短提交号。
   ```sh
   npm run verify:online -- https://gomoku.yagu.ddns-ip.net "$(git rev-parse --short HEAD)"
   ```
3. 同时检查 [版本接口](https://gomoku.yagu.ddns-ip.net/api/version)、[中文入口](https://gomoku.yagu.ddns-ip.net/zh) 与英文页脚，核对新版页头、模式、反馈入口和棋盘。分别记录页面、版本、轮询、WebSocket 结果。若仍为旧版或出现 502，再过 90 秒复查。
4. 若主线已更新而页面、样式表与接口均旧，通过原发布系统核对触发记录、主机检出的提交、构建结果及自定义服务的实际运行版本。若页面与 API 版本不同，先排查静态产物与服务进程的版本。仅有 HTTP 200 不能证明新版本已上线。

## 回退与未验场景

上一可用应用为 `b7b44b90904e1ea0b152e09cbd2191c8a6bbcb4a`，与 `dd94e9b` 的应用内容一致。发布前保留可恢复的上一版产物和持久化目录。需要回退时用原发布系统切回已验证的构建，保留数据和已合入的项目规则。服务使用 `npm start` 挂载 Socket.IO，详见[仓库说明](../../README.md)。

对局、账号、榜单和反馈写入测试仅在独立本机服务与临时存储运行。两台 Windows 电脑、实体手机竖屏、真实掉线重连及公共站三局好友房尚未签署。
