// Mihomo Party / Clash Verge Rev 流媒体与 Emby 一键覆写脚本 (JavaScript)
// 自动创建 Streaming-4K、TikTok-Fixed、Emby-Media 三个策略组并置顶对应分流规则

function main(config) {
  const metaFilter = /剩余|到期|流量|官网|重置/i;
  const hkFilter = /港|HK|Hong|澳|MO|剩余|到期|流量|官网|重置/i;
  const allProxies = (config.proxies || []).map((p) => p.name);
  const mediaNodes = allProxies.filter((n) => !metaFilter.test(n));
  const tiktokNodes = allProxies.filter((n) => !hkFilter.test(n));

  config["proxy-groups"] = config["proxy-groups"] || [];
  const ensureGroup = (name, proxies) => {
    if (!config["proxy-groups"].some((g) => g.name === name)) {
      config["proxy-groups"].unshift({
        name,
        type: "select",
        proxies: proxies.length ? proxies : allProxies,
      });
    }
  };

  ensureGroup("Emby-Media", ["DIRECT", ...mediaNodes]);
  ensureGroup("TikTok-Fixed", tiktokNodes);
  ensureGroup("Streaming-4K", mediaNodes);

  config["rule-providers"] = config["rule-providers"] || {};
  const baseUrl = "https://raw.githubusercontent.com/finalSddd/streaming-proxy-rules/main/rules/clash";
  const providers = {
    netflix: `${baseUrl}/netflix.yaml`,
    disney: `${baseUrl}/disney.yaml`,
    tiktok: `${baseUrl}/tiktok.yaml`,
    "emby-players": `${baseUrl}/emby-players.yaml`,
  };

  Object.keys(providers).forEach((key) => {
    config["rule-providers"][key] = {
      type: "http",
      behavior: "classical",
      url: providers[key],
      path: `./ruleset/${key}.yaml`,
      interval: 86400,
    };
  });

  config.rules = config.rules || [];
  const injectRules = [
    "RULE-SET,netflix,Streaming-4K",
    "RULE-SET,disney,Streaming-4K",
    "RULE-SET,tiktok,TikTok-Fixed",
    "RULE-SET,emby-players,Emby-Media",
  ];
  injectRules.reverse().forEach((rule) => {
    if (!config.rules.includes(rule)) {
      config.rules.unshift(rule);
    }
  });

  return config;
}
