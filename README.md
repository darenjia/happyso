# HentaiPark 插件仓（X 视频源）

面向 [HentaiPark](https://github.com/twobirdsfly/Hentai-Park) 的第三方站点插件（`apiVersion: 2`）。

| key | 站点 | 类型 | 版本 |
| --- | --- | --- | --- |
| `xhotvideo` | [xhotvideo.com](https://xhotvideo.com/) | video / adult | 0.0.1 |
| `twixive` | [twixive.net](https://twixive.net/) | video / adult | 0.0.1 |

最低应用版本：`0.13.6`

## 安装

App：**我的 → 站点 → 添加站点**，粘贴仓库清单：

```text
https://raw.githubusercontent.com/darenjia/happyso/main/index.json
```

也可单独安装脚本：

```text
.../sources/xhotvideo.js
.../sources/twixive.js
```

## 目录

```text
index.json                 # App 入口清单（含 sha256）
sources/xhotvideo.js
sources/twixive.js
tools/                     # 自第三方仓拉取的索引/校验工具
  build-index.mjs
  harness.mjs
  manifest.mjs
reference/                 # 第三方仓参考（清单样例，非本仓插件）
  dclindev-index.json
  enenZs-index.json
  dclindev-README.md
package.json
.gitattributes             # 禁 CRLF，保证 sha256 稳定
```

工具与 `.gitattributes` / `package.json` 结构参考自 [dclindev/hentaipark-plugins](https://github.com/dclindev/hentaipark-plugins)（独立维护，与本仓无隶属关系）。

## 维护

```bash
# 改 sources/<key>.js 后 version 补丁 +1，再重建索引
node tools/build-index.mjs
node tools/build-index.mjs --check
```

## 插件说明

### XHotVideo

- 最新 / 播放榜 / 收藏榜 / 时长 / 周期热门
- 搜索按标签 slug（如 `anime`）
- 详情页解析 MP4（Twitter CDN）

### TwiXive

- 24 小时 / 3 日 / 7 日榜、最新、热门趋势
- 搜索按作者用户名（如 `hanyantai`）
- 详情 `/video/{mediaId}` 解析直链 MP4
- 列表首屏约 50 条；公开 `?page=` 不分页

## 说明

- 内容来自第三方站点公开链接，插件不托管视频。
- 媒体在 `video.twimg.com`，封面在 `pbs.twimg.com`，部分网络需代理。
- 仅供当地法律允许范围内的成年人使用。
