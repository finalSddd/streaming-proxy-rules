# streaming-proxy-rules

精选、持续维护的 **海外流媒体与 Emby 4K 分流规则集（Clash / Mihomo / Clash Verge Rev / Mihomo Party / Sing-box）**，覆盖 **Netflix（奈飞）、Disney+ / Hulu / Hotstar、YouTube / HBO Max / Spotify / Prime Video / 巴哈姆特 / TVB、TikTok 以及 Emby / TMDB 海报刮削与播放器同步**。

> 解决观影党最常见的三大痛点：**① 奈飞与 Disney+ 混走普通节点导致仅看自制剧或报 E106/Error 83；② Emby 直连服误走代理白白烧光流量、或者 TMDB 海报墙加载失败；③ TikTok 节点乱跳导致黑屏与 0 播放。**

---

## 规则清单

| 规则文件 | 格式 | 覆盖范围 | Raw 订阅地址 |
| :--- | :--- | :--- | :--- |
| `rules/clash/streaming-all.yaml` | Clash / Mihomo (`classical`) | **全合集**（Netflix + Disney+ + YouTube/HBO/Spotify + TikTok + Emby） | `https://raw.githubusercontent.com/finalSddd/streaming-proxy-rules/main/rules/clash/streaming-all.yaml` |
| `rules/clash/netflix.yaml` | Clash / Mihomo (`classical`) | Netflix 主站、视频 CDN（`nflxvideo.net`）、解锁测速域名、`fast.com` | `https://raw.githubusercontent.com/finalSddd/streaming-proxy-rules/main/rules/clash/netflix.yaml` |
| `rules/clash/disney.yaml` | Clash / Mihomo (`classical`) | Disney+、Bamgrid CDN、Hulu、ESPN、Hotstar | `https://raw.githubusercontent.com/finalSddd/streaming-proxy-rules/main/rules/clash/disney.yaml` |
| `rules/clash/youtube-media.yaml` | Clash / Mihomo (`classical`) | YouTube 4K/8K、HBO Max、Spotify、Prime Video、Apple TV+、巴哈姆特、TVB | `https://raw.githubusercontent.com/finalSddd/streaming-proxy-rules/main/rules/clash/youtube-media.yaml` |
| `rules/clash/tiktok.yaml` | Clash / Mihomo (`classical`) | TikTok 国际版全系 API 与直播/视频 CDN | `https://raw.githubusercontent.com/finalSddd/streaming-proxy-rules/main/rules/clash/tiktok.yaml` |
| `rules/clash/emby-players.yaml` | Clash / Mihomo (`classical`) | Emby 官方验证、TMDB / TVDB / Fanart 海报刮削、字幕 API、Infuse 同步 | `https://raw.githubusercontent.com/finalSddd/streaming-proxy-rules/main/rules/clash/emby-players.yaml` |
| `rules/sing-box/streaming-all.json` | Sing-box (`rule-set v2`) | 全合集 JSON 源码（支持编译为 `.srs`） | `https://raw.githubusercontent.com/finalSddd/streaming-proxy-rules/main/rules/sing-box/streaming-all.json` |

---

## 快速上手

### 1. Clash / Mihomo / Clash Verge Rev（按场景拆分策略组）

完整示例见 [`examples/mihomo-streaming-override.yaml`](examples/mihomo-streaming-override.yaml)：

```yaml
proxy-groups:
  - name: Streaming-4K
    type: select
    include-all: true
    exclude-filter: "(?i)剩余|到期|官网|流量"

  - name: TikTok-Fixed
    type: select
    include-all: true
    exclude-filter: "(?i)港|HK|Hong|澳|MO|剩余|到期|官网"

  - name: Emby-Media
    type: select
    proxies:
      - DIRECT
      - Streaming-4K
    include-all: true

rule-providers:
  netflix:
    type: http
    behavior: classical
    url: "https://raw.githubusercontent.com/finalSddd/streaming-proxy-rules/main/rules/clash/netflix.yaml"
    path: ./ruleset/netflix.yaml
    interval: 86400
  disney:
    type: http
    behavior: classical
    url: "https://raw.githubusercontent.com/finalSddd/streaming-proxy-rules/main/rules/clash/disney.yaml"
    path: ./ruleset/disney.yaml
    interval: 86400
  tiktok:
    type: http
    behavior: classical
    url: "https://raw.githubusercontent.com/finalSddd/streaming-proxy-rules/main/rules/clash/tiktok.yaml"
    path: ./ruleset/tiktok.yaml
    interval: 86400
  emby-players:
    type: http
    behavior: classical
    url: "https://raw.githubusercontent.com/finalSddd/streaming-proxy-rules/main/rules/clash/emby-players.yaml"
    path: ./ruleset/emby-players.yaml
    interval: 86400

rules:
  - RULE-SET,netflix,Streaming-4K
  - RULE-SET,disney,Streaming-4K
  - RULE-SET,tiktok,TikTok-Fixed
  - RULE-SET,emby-players,Emby-Media
```

> **Emby 省流量小技巧**：如果你用的 Emby 服支持国内直连优化线路，只需把 `Emby-Media` 切到 `DIRECT`；若是纯海外公费服或需要加速 4K 蓝光原盘，切到大带宽节点即可。同时，TMDB 刮削域名走代理可避免 Infuse / VidHub 海报墙加载失败。

### 2. Mihomo Party / Clash Verge Rev（一键 JS 覆写脚本）

直接导入 [`examples/mihomo-party-streaming.js`](examples/mihomo-party-streaming.js)，自动创建 `Streaming-4K`、`TikTok-Fixed`、`Emby-Media` 三个独立分组并置顶分流规则，订阅刷新不丢失。

### 3. Sing-box 编译为 `.srs`

```bash
sing-box rule-set compile --output streaming-all.srs rules/sing-box/streaming-all.json
```

---

## 配套实测指南与工具参考

配置好分流规则后，如仍遇到奈飞仅看自制剧、提示代理报错（E106）或晚高峰 4K 缓冲，多半与出口 IP 纯净度和带宽余量有关，可参考以下实测文档排查：

- **奈飞与 4K 流媒体实测**：[2026 奈飞 Netflix / Disney+ / 4K 大流量机场实测榜单](https://jichangce.com/netflix-disney-streaming-unlock-test/)
- **免费 Emby 影视库攻略**：[2026 送 Emby 影视库的机场推荐与 4K 私有影院实测](https://jichangce.com/emby-proxy-services-2026/)
- **Netflix 报错排查**：[Netflix 提示 VPN 或代理（E106）原因与排查方法](https://jichangce.com/streaming-unlock-principles/)
- **TikTok 环境隔离**：[2026 TikTok 专线与原生 IP 环境防限流实操指南](https://jichangce.com/tiktok-exclusive-nodes/)
- **隐私版订阅清洗工具**：[纯前端零隐私上传订阅转换与规则清洗工具](https://jichangce.com/tools/)（本地浏览器解析，不上传订阅 Token）

### 姊妹规则仓库

- **AI 工具专属分流规则**（ChatGPT / Claude / Gemini / Cursor / Claude Code）：[finalSddd/ai-proxy-rules](https://github.com/finalSddd/ai-proxy-rules)

---

## License

[MIT](LICENSE)
