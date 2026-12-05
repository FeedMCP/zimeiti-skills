# zimeiti-skills — 自媒体与运营增长 Agent Skills 合集

**开箱即用的 6 套自媒体/增长运营 Agent Skill，兼容 Claude Code、Cursor、OpenAI Codex、DeepSeek Harness (DSH)、WorkBuddy 等主流 AI 客户端。底层直连 [FeedMCP](https://feedmcp.com/zh/?utm_source=github-zimeiti-skills) 公开数据 MCP Server（21 平台 193 个接口），全程先估价后取数、失败不收费。**

> [官网中文文档](https://feedmcp.com/zh/?utm_source=github-zimeiti-skills) · [获取 API Key（送 $0.10 试用额度，无需绑卡）](https://feedmcp.com/console/keys/?utm_source=github-zimeiti-skills) · [FeedMCP 主仓库](https://github.com/FeedMCP/feedmcp)

---

## 包含的 6 个高频运营 Skill

| Skill | 适用场景 | 涉及核心平台与接口 |
| --- | --- | --- |
| [`hot-topic-radar`](./skills/hot-topic-radar/SKILL.md) | 跨平台爆款选题雷达（每日热点交叉验证） | 抖音/微博/B站/知乎/快手/TikTok 热榜 + 巨量算数/蒲公英/微信指数 |
| [`comment-pain-points`](./skills/comment-pain-points/SKILL.md) | 评论区用户痛点、买前顾虑与需求聚类 | 小红书/抖音/公众号/YouTube/Reddit 评论批量挖掘 |
| [`creator-due-diligence`](./skills/creator-due-diligence/SKILL.md) | 达人投放背调与商单报价核验 | 小红书蒲公英 + 抖音星图报价、受众画像与近期作品 |
| [`competitor-monitor`](./skills/competitor-monitor/SKILL.md) | 竞品广告素材与社媒动态追踪 | Meta / Google / TikTok 广告库 + 全平台竞品主页 |
| [`wechat-archive`](./skills/wechat-archive/SKILL.md) | 微信公众号对标拆解与知识库归档 | 公众号历史文章列表 + 阅读点赞在看数据 + 正文提取 |
| [`video-transcript-breakdown`](./skills/video-transcript-breakdown/SKILL.md) | 爆款视频字幕提取与拉片脚本拆解 | YouTube / Meta Ads / Reddit / LinkedIn 带时间戳字幕 |

---

## 快速安装

1. 在你的 AI 客户端中配置 FeedMCP MCP Server：
   - 远程 Streamable HTTP：`https://api.feedmcp.com/mcp`（Header：`Authorization: Bearer fmk_live_...`）
   - 或本地 stdio：`npx -y @feedmcp/mcp`（见 [FeedMCP/feedmcp-mcp](https://github.com/FeedMCP/feedmcp-mcp)）
2. 将 `skills/` 目录下的单个或多个子文件夹复制到客户端的 skills 目录（例如 `.claude/skills/`、`.codex/skills/` 或 `.agents/skills/`）。

---

## 自检测试

```bash
node test.mjs
```

自动校验 6 个 Skill 的 YAML frontmatter，并在线核对每个引用的 FeedMCP Endpoint ID 均真实存在于 `https://api.feedmcp.com/v1/catalog/prices`。

## License

MIT
