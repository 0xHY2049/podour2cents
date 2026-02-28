/*
 * Design: "金融报刊" Editorial Finance — Neo-Editorial
 * Charcoal #1A1A1A, Gold #E8C95A, Teal #1A5C5C, Cream #FFFDF5
 * Fonts: Playfair Display (display), Source Sans 3 + Noto Sans SC (body), DM Mono (data)
 */

export const BRAND = {
  name: "支无不言",
  nameEn: "PodOur2Cents",
  tagline: {
    zh: "中文世界首档深度聚焦区块链支付与稳定币的播客",
    en: "The Premier Chinese-Language Podcast on Blockchain Payments & Stablecoins",
  },
  slogan: {
    zh: "我们不只是一档播客，而是全球新支付行业深度对话的入口",
    en: "More than a podcast — your gateway to in-depth dialogue on the global new-payment industry",
  },
  description: {
    zh: "「支无不言」是一档聚焦区块链支付与稳定币的中文独立媒体，由前深度调查记者 Hazel 与金融科技增长专家 Ivy 联合主理。我们通过播客、文字专栏和视频，为全球华语专业群体提供「新支付」领域的双视角深度解读，覆盖稳定币、跨境结算、新兴市场支付基础设施、合规与制度设计等核心议题。",
    en: "PodOur2Cents is an independent Chinese-language media outlet focused on blockchain payments and stablecoins. Co-hosted by former investigative journalist Hazel and FinTech growth expert Ivy, we deliver dual-perspective deep dives into the \"new payments\" space — covering stablecoins, cross-border settlement, emerging-market payment infrastructure, compliance and institutional design — through podcasts, written columns and video.",
  },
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
  heroBg: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/editorial-hero-bg-knF6mri4KsBhK8csFEqiRB.webp",
  ctaBg: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/editorial-cta-bg-AndeNMcneZw2sXCHyqHaDJ.webp",
  pattern: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/editorial-pattern-6LeRj8ZTkjaTJcGt3vBDwE.webp",
  // Video screenshots from YouTube
  ep19: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/ep19_guest_77ee340f.jpg",
  ep13: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/ep13_guest_faa00446.jpg",
  ep15: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/ep15_guest_d005d46b.jpg",
  ep14: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/ep14_guest_543c3a7e.jpg",
  ep02: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/ep02_guest_18e891cd.jpg",
  logoSquareNew: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/支无不言logo正方形_e0c8fe17.png",
};

// Map some episodes to their screenshot images for featured display
export const EPISODE_IMAGES: Record<string, string> = {
  EP19: IMAGES.ep19,
  EP15: IMAGES.ep15,
  EP14: IMAGES.ep14,
  EP13: IMAGES.ep13,
  EP02: IMAGES.ep02,
};

export const METRICS = [
  { value: "19+", label: { zh: "已发布节目", en: "Episodes" }, icon: "mic" },
  { value: "40,000+", label: { zh: "累计播放量", en: "Total Plays" }, icon: "play" },
  { value: "40%+", label: { zh: "平均完播率", en: "Avg. Completion" }, icon: "chart" },
  { value: "1,000,000+", label: { zh: "全平台阅读", en: "Cross-Platform Reads" }, icon: "eye" },
  { value: "5,000+", label: { zh: "小宇宙订阅", en: "Podcast Subscribers" }, icon: "users" },
  { value: "600+", label: { zh: "精英私域社群", en: "Private Community" }, icon: "crown" },
];

export const HOSTS = [
  {
    name: "Hazel Hu",
    role: { zh: "主理人 / 内容", en: "Host / Content" },
    bio: {
      zh: "6+ 年财经媒体记者经验，华语公共物品基金 GCC 核心贡献者，关注加密的实际落地应用。",
      en: "6+ years as a financial journalist. Core contributor to GCC (Greater China Commons). Focused on real-world crypto adoption.",
    },
    social: { x: "0xHY2049" },
  },
  {
    name: "Ivy Zeng",
    role: { zh: "主持人 / 增长", en: "Co-host / Growth" },
    bio: {
      zh: "关注 Agentic Payment 实际应用，专注 FinTech 增长，曾负责新型银行拉美区域增长。",
      en: "Focused on Agentic Payment applications and FinTech growth. Previously led LATAM growth for a neobank.",
    },
    social: { x: "IvyLeanIn" },
  },
];

export const AUDIENCE_TAGS = {
  zh: [
    "银行 & 传统金融", "支付机构", "金融科技", "互联网 & 科技",
    "Crypto & Web3", "投资机构 & VC", "跨境电商 & 出海",
    "合规 & 法律", "学术 & 研究", "创业者",
  ],
  en: [
    "Banking & TradFi", "Payment Institutions", "FinTech", "Internet & Tech",
    "Crypto & Web3", "VC & PE", "Cross-border E-commerce",
    "Compliance & Legal", "Academia & Research", "Entrepreneurs",
  ],
};

export const GUEST_CATEGORIES = [
  {
    category: { zh: "传统支付巨头", en: "Payment Giants" },
    names: "Visa, PayPal",
  },
  {
    category: { zh: "持牌金融机构", en: "Licensed Financial Institutions" },
    names: "Banking Circle, Futu Holdings",
  },
  {
    category: { zh: "支付基础设施 & Fintech", en: "Payment Infra & Fintech" },
    names: "PayerMax, Kravata, AllScale, AEON, Interlace",
  },
  {
    category: { zh: "AI、安全、合规 & 投资", en: "AI, Security, Compliance & Investment" },
    names: "KiteAI, BlockSec, KUN Global, SNZ Holding",
  },
];

export const PLATFORMS = [
  { name: { zh: "小宇宙", en: "Xiaoyuzhou FM" }, type: "podcast", url: "https://www.xiaoyuzhoufm.com/podcast/681b47122ad01a51a21cd515" },
  { name: { zh: "Apple Podcasts", en: "Apple Podcasts" }, type: "podcast", url: "https://podcasts.apple.com/gb/podcast/%E6%94%AF%E6%97%A0%E4%B8%8D%E8%A8%80/id1819524421" },
  { name: { zh: "YouTube", en: "YouTube" }, type: "video", url: "https://www.youtube.com/@PodOur2Cents" },
  { name: { zh: "微信公众号", en: "WeChat Official" }, type: "article", url: "#" },
  { name: { zh: "Substack 专栏", en: "Substack" }, type: "article", url: "https://podour2cents.substack.com" },
  { name: { zh: "X (Twitter)", en: "X (Twitter)" }, type: "social", url: "https://x.com/PodOur2Cents" },
];

export const B2B_SERVICES = [
  {
    title: { zh: "资源搭建", en: "Resource Building" },
    desc: {
      zh: "帮助企业对接支付、合规、技术等领域的核心资源，搭建行业生态网络。",
      en: "Connect enterprises with core resources in payments, compliance and technology to build industry ecosystems.",
    },
    icon: "network",
  },
  {
    title: { zh: "渠道联络", en: "Channel Connections" },
    desc: {
      zh: "利用我们的媒体网络和行业人脉，为企业打通关键渠道与合作伙伴关系。",
      en: "Leverage our media network and industry connections to open key channels and partnerships for your business.",
    },
    icon: "handshake",
  },
  {
    title: { zh: "融资与牌照服务", en: "Fundraising & Licensing" },
    desc: {
      zh: "提供融资对接和牌照申请方面的咨询与资源支持，助力企业合规出海。",
      en: "Provide advisory and resource support for fundraising and license applications to help businesses expand compliantly.",
    },
    icon: "shield",
  },
];

export type Episode = {
  ep: string;
  title: { zh: string; en: string };
  tags: string[];
  xiaoyuzhouUrl?: string;
  youtubeUrl?: string;
  appleUrl?: string;
  lang?: string;
  imageUrl?: string;
};

export const EPISODES: Episode[] = [
  {
    ep: "EP19",
    title: { zh: "当占领时间线的🦞OpenClaw有了钱包", en: "When OpenClaw Got a Crypto Wallet" },
    tags: ["Wallet", "Consumer App"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/691cb1bdcbba038b4231eec9",
    youtubeUrl: "https://www.youtube.com/watch?v=_8QVfu54GV0",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/ep19_guest_77ee340f.jpg",
  },
  {
    ep: "EP18",
    title: { zh: "一年处理15万亿美元的Visa，不想被稳定币\"杀死\"", en: "Visa Processes $15T/yr — and Won't Be Killed by Stablecoins" },
    tags: ["Visa", "TradFi"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/6899b8ae20a2906a4dfb1290",
    youtubeUrl: "https://www.youtube.com/@PodOur2Cents",
  },
  {
    ep: "EP17",
    title: { zh: "我为什么还在做 Web3 支付？AllScale 创始人的年末 Neobank随想", en: "Banking the 'One Person Business': Yzi Labs, Stablecoins & The Global Payment Endgame" },
    tags: ["Neobank", "Startup"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/690c8313af4fc00da772db93",
    youtubeUrl: "https://www.youtube.com/watch?v=e98LZ_FL8YE",
  },
  {
    ep: "EP16",
    title: { zh: "链上美股\"正规军\"、百万亿基建试点和华盛顿的阳谋", en: "On-Chain US Equities, $100T Infra Pilots & Washington's Grand Plan" },
    tags: ["RWA", "Regulation"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/69090640916b26deb6777c8d",
    youtubeUrl: "https://www.youtube.com/watch?v=OQQSUa8iUs8",
  },
  {
    ep: "AMA",
    title: { zh: "在通胀率200%的阿根廷用加密支付？替你肉身测试了！", en: "Crypto Payments in Argentina with 200% Inflation — Field-Tested!" },
    tags: ["Argentina", "Field Test"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/68fda3f4083a71a4eb43641a",
  },
  {
    ep: "EP15",
    title: { zh: "获Paypal和Coinbase投资，KiteAI要给Agent发护照?", en: "Backed by PayPal & Coinbase, KiteAI Wants to Issue Passports for AI Agents" },
    tags: ["AI Agent", "Investment"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/68f28022456ffec65e4e2463",
    youtubeUrl: "https://www.youtube.com/watch?v=xBcS5a21c88",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/ep15_guest_d005d46b.jpg",
  },
  {
    ep: "EP14",
    title: { zh: "踩中出海风口，做对B2B跨境支付？和Interlace聊聊创业心法", en: "Riding the Go-Global Wave: B2B Cross-Border Payments with Interlace" },
    tags: ["B2B", "Cross-border"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/68ca5e20a56ca3e0c4ddcfd4",
    youtubeUrl: "https://www.youtube.com/watch?v=OhegHGSpkTQ",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/ep14_guest_543c3a7e.jpg",
  },
  {
    ep: "EP13",
    title: { zh: "AI支付革命已开局，x402还缺哪块拼图?", en: "The AI Payment Revolution Has Begun — What's Missing from x402?" },
    tags: ["AI Payments", "x402"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/68c2a0c1a56ca3e0c4e80026",
    youtubeUrl: "https://www.youtube.com/watch?v=eqQ5mreVsZU",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/ep13_guest_faa00446.jpg",
  },
  {
    ep: "EP12",
    title: { zh: "电诈和人口贩卖背后，链上反洗钱的攻防战", en: "Behind Scams & Trafficking: The On-Chain AML Battle" },
    tags: ["AML", "Security"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/68a3c20c42cc2798e73ce47d",
    youtubeUrl: "https://www.youtube.com/watch?v=ZmgH6gSAgvw",
  },
  {
    ep: "EP11",
    title: { zh: "百亿爆仓惊魂夜后，再来谈谈USDe", en: "After the $10B Liquidation Night — Let's Talk USDe Again" },
    tags: ["USDe", "Stablecoin"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/6899b8ae20a2906a4dfb1290",
    youtubeUrl: "https://www.youtube.com/watch?v=VB5TWN4dHVA",
  },
  {
    ep: "EP10",
    title: { zh: "Agentic Commerce 智能体电商时代，AI如何重塑购物体验", en: "Agentic Commerce: How AI Is Reshaping Shopping" },
    tags: ["AI", "E-commerce"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/6888636420a2906a4d70037c",
    youtubeUrl: "https://www.youtube.com/watch?v=NsXDFh3zup8",
  },
  {
    ep: "EP09",
    title: { zh: "Vibe Coding时代，独立开发者出海如何收款", en: "Vibe Coding Era: How Indie Devs Get Paid Going Global" },
    tags: ["Developer", "Payments"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/6877793420a2906a4d293881",
    youtubeUrl: "https://www.youtube.com/watch?v=didFFy4LYcw",
  },
  {
    ep: "串台",
    title: { zh: "大航海时代，离岸人民币稳定币的野望", en: "Age of Exploration: The Ambition of Offshore RMB Stablecoins" },
    tags: ["RMB", "Stablecoin"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/68668f0420a2906a4de23881",
  },
  {
    ep: "EP08",
    title: { zh: "香港资深合规官解读稳定币监管", en: "A Senior HK Compliance Officer Decodes Stablecoin Regulation" },
    tags: ["Hong Kong", "Compliance"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/68558f0420a2906a4de23881",
    youtubeUrl: "https://www.youtube.com/watch?v=b4q9aw1E5Ck",
  },
  {
    ep: "EP07",
    title: { zh: "从加密货币的扫码聚合支付，到AI时代的星辰大海", en: "From Crypto QR Payments to the AI Frontier" },
    tags: ["Aggregated Pay", "AI"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/68448f0420a2906a4de23881",
    youtubeUrl: "https://www.youtube.com/watch?v=HRNoVlGJTnw",
  },
  {
    ep: "EP06",
    title: { zh: "美股链上转生的奇妙异世界", en: "The Wonderful World of On-Chain US Equities" },
    tags: ["On-chain Stocks", "RWA"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/68338f0420a2906a4de23881",
    youtubeUrl: "https://www.youtube.com/watch?v=ZKQ5eW35gVM",
  },
  {
    ep: "EP05",
    title: { zh: "一份中东北非跨境支付作战地图", en: "A MENA Cross-Border Payment Battle Map" },
    tags: ["MENA", "Cross-border"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/episode/68228f0420a2906a4de23881",
    youtubeUrl: "https://www.youtube.com/watch?v=z-oZRxkx5nQ",
  },
  {
    ep: "EP03",
    title: { zh: "巨头抢滩时，他帮华人商家用稳定币闯亚非拉", en: "While Giants Land-Grab, He Helps Chinese Merchants Use Stablecoins in Asia, Africa & LATAM" },
    tags: ["Go-global", "Stablecoin"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/podcast/681b47122ad01a51a21cd515",
    youtubeUrl: "https://www.youtube.com/watch?v=LYr5LimiSv4",
  },
  {
    ep: "EP02",
    title: { zh: "为什么我们看好稳定币前景，但未必看好Circle", en: "Why We're Bullish on Stablecoins but Not Necessarily on Circle" },
    tags: ["Circle", "Stablecoin"],
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/podcast/681b47122ad01a51a21cd515",
    youtubeUrl: "https://www.youtube.com/watch?v=Tev2gmzvYLo",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663028237570/j99ySUGB2d77VZwnsDk6gG/ep02_guest_18e891cd.jpg",
  },
  {
    ep: "EP01",
    title: { zh: "拿到Circle投资，这位哥伦比亚大哥在拉美做稳定币创业", en: "Circle-Backed: A Colombian Entrepreneur Building Stablecoin Payments in LATAM" },
    tags: ["LATAM", "Startup"],
    lang: "EN",
    xiaoyuzhouUrl: "https://www.xiaoyuzhoufm.com/podcast/681b47122ad01a51a21cd515",
    youtubeUrl: "https://www.youtube.com/watch?v=sn6lWPvh1CI",
    appleUrl: "https://podcasts.apple.com/gb/podcast/%E6%94%AF%E6%97%A0%E4%B8%8D%E8%A8%80/id1819524421",
  },
];
