/*
 * Design: "温暖对话" Warm Dialogue — Humanist Tech
 * Brand colors: Gold #E8C95A, Teal #1A5C5C, Cream #FFFDF5
 */

export const BRAND = {
  name: "支无不言",
  nameEn: "PodOur2Cents",
  tagline: "The Premier Chinese-Language Podcast on Blockchain Payments",
  taglineCn: "中文世界首档深度聚焦区块链支付与稳定币的播客",
  slogan: "我们不只是一档播客，而是全球新支付行业深度对话的入口",
  description: "由前深度调查记者 Hazel 与金融科技增长专家 Ivy 联合主持，为全球华语专业群体提供「新支付」领域的双视角深度解读。内容覆盖稳定币、跨境结算、新兴市场支付基础设施、合规与制度设计等核心议题，是传统金融与 Web3 世界之间的桥梁。",
  email: "podourtwocents@gmail.com",
  logoSquare: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/支无不言logo正方形_da754931.png",
  logoWide: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/支无不言logo横版_23a7d2b6.PNG",
  logoCutout: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/支无不言logo抠图_88f23ed2.png",
  links: {
    xiaoyuzhou: "https://www.xiaoyuzhoufm.com/podcast/681b47122ad01a51a21cd515",
    apple: "https://podcasts.apple.com/gb/podcast/%E6%94%AF%E6%97%A0%E4%B8%8D%E8%A8%80/id1819524421",
    youtube: "https://www.youtube.com/@PodOur2Cents",
    twitter: "https://x.com/PodOur2Cents",
    substack: "https://podour2cents.substack.com",
  },
};

export const IMAGES = {
  heroBg: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/hero-bg-Cox6pTEkVN7GYJBZ8AKS8r.webp",
  aboutBg: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/about-section-bg-P8eMSXn8E6j2rExhdNTxHK.webp",
  episodesDecor: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/episodes-decoration-WzxHhw63433KWcUa3GmDiD.webp",
  networkIllustration: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/network-illustration-R3hYyzYAUGTeYX38NSfn83.webp",
  ctaBg: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/cta-bg-gHiQS4hw3Ej9cqGuyUuhdu.webp",
};

export const METRICS = [
  { value: "19+", label: "已发布节目", icon: "mic" },
  { value: "40,000+", label: "累计播放量", icon: "play" },
  { value: "40%+", label: "平均完播率", icon: "chart" },
  { value: "1,000,000+", label: "全平台阅读", icon: "eye" },
  { value: "5,000+", label: "小宇宙订阅", icon: "users" },
  { value: "600+", label: "精英私域社群", icon: "crown" },
];

export const HOSTS = [
  {
    name: "Hazel Hu",
    role: "主理人 / Host",
    bio: "6+ 年财经媒体记者经验，华语公共物品基金 GCC 核心贡献者，关注加密的实际落地应用。",
    social: { x: "0xHY2049", jike: "一只不走心的越越" },
  },
  {
    name: "Ivy Zeng",
    role: "主持人 / Co-host",
    bio: "曾在 VC 做投后，参与 pop-up city 与支付结缘，目前在新型银行 Infini 负责拉美地区增长。",
    social: { x: "IvyLeanIn" },
  },
];

export const AUDIENCE_CATEGORIES = [
  {
    category: "银行 & 传统金融",
    orgs: "汇丰、中国银行、交通银行、德意志银行、信银国际、微众银行、华泰国际、中信建投、国泰海通、Baillie Gifford",
  },
  {
    category: "支付机构 & 金融科技",
    orgs: "Stripe、银联、万事达、支付宝、微信支付、PayerMax、PingPong、空中云汇、PhotonPay、Payoneer",
  },
  {
    category: "互联网 & 科技巨头",
    orgs: "京东、阿里巴巴、蚂蚁集团、腾讯、华为、百度、美团、携程、快手、富途、雪球",
  },
  {
    category: "Crypto & Web3",
    orgs: "OKX、Binance、HashKey、Cobo、OSL、Bybit、Bitget、Circle、WSPN、Avalanche",
  },
  {
    category: "投资机构 & VC/PE",
    orgs: "钟鼎资本、百度风投、Mirae Asset、CDH Investments、Sands Talk Capital 等",
  },
  {
    category: "跨境电商 & 出海",
    orgs: "Shopify 创业者、跨境电商企业、出海 Fintech、外贸企业、海外营销机构",
  },
];

export const GUEST_CATEGORIES = [
  {
    category: "传统支付巨头",
    names: "Visa、PayPal 战略负责人和资深人士",
  },
  {
    category: "持牌金融机构",
    names: "Banking Circle、富途控股高管",
  },
  {
    category: "支付基础设施 & Fintech",
    names: "PayerMax、Kravata、AllScale、AEON、Interlace 创始人及高管",
  },
  {
    category: "AI、安全、合规 & 投资",
    names: "KiteAI、BlockSec、KUN Global、SNZ Holding",
  },
];

export const PARTNERS = ["OSL", "Interlace", "BlockSec", "Cobo"];

export const EPISODES = [
  { ep: "EP19", title: "当占领时间线的🦞OpenClaw有了钱包", tags: ["钱包", "消费者应用"] },
  { ep: "EP18", title: "一年处理15万亿美元的Visa，不想被稳定币\"杀死\"", tags: ["Visa", "传统支付"] },
  { ep: "EP17", title: "我为什么还在做 Web3 支付？AllScale 创始人的年末 Neobank随想", tags: ["Neobank", "创业"] },
  { ep: "EP16", title: "链上美股\"正规军\"、百万亿基建试点和华盛顿的阳谋", tags: ["RWA", "监管"] },
  { ep: "AMA", title: "在通胀率200%的阿根廷用加密支付？替你肉身测试了！", tags: ["阿根廷", "实地测试"] },
  { ep: "EP15", title: "获Paypal和Coinbase投资，KiteAI要给Agent发护照?", tags: ["AI Agent", "投资"] },
  { ep: "EP14", title: "踩中出海风口，做对B2B跨境支付？和Interlace聊聊创业心法", tags: ["B2B", "跨境支付"] },
  { ep: "EP13", title: "AI支付革命已开局，x402还缺哪块拼图?", tags: ["AI支付", "x402"] },
  { ep: "EP12", title: "电诈和人口贩卖背后，链上反洗钱的攻防战", tags: ["反洗钱", "安全"] },
  { ep: "EP11", title: "百亿爆仓惊魂夜后，再来谈谈USDe", tags: ["USDe", "稳定币"] },
  { ep: "EP10", title: "Agentic Commerce 智能体电商时代，AI如何重塑购物体验", tags: ["AI", "电商"] },
  { ep: "EP09", title: "Vibe Coding时代，独立开发者出海如何收款", tags: ["开发者", "收款"] },
  { ep: "串台", title: "大航海时代，离岸人民币稳定币的野望", tags: ["人民币", "稳定币"] },
  { ep: "EP08", title: "香港资深合规官解读稳定币监管", tags: ["香港", "合规"] },
  { ep: "EP07", title: "从加密货币的扫码聚合支付，到AI时代的星辰大海", tags: ["聚合支付", "AI"] },
  { ep: "EP06", title: "美股链上转生的奇妙异世界", tags: ["链上美股", "RWA"] },
  { ep: "EP05", title: "一份中东北非跨境支付作战地图", tags: ["中东", "跨境支付"] },
  { ep: "EP03", title: "巨头抢滩时，他帮华人商家用稳定币闯亚非拉", tags: ["出海", "稳定币"] },
  { ep: "EP02", title: "为什么我们看好稳定币前景，但未必看好Circle", tags: ["Circle", "稳定币"] },
  { ep: "EP01", title: "拿到Circle投资，这位哥伦比亚大哥在拉美做稳定币创业", tags: ["拉美", "创业"], lang: "EN" },
];
