// 网站内容都在这个文件里。发新一期节目：在 EPISODES 最上面加一行，推送到 GitHub 即可。
// title / guest 写成 [中文, English]；xyz = 小宇宙单集 ID，yt = YouTube 视频 ID，没有就不写。
const EPISODES = [
  { ep: "25", date: "2026.12", min: 41, topic: "ai", title: ["最好的 Q-Day，是什么都没发生", "The best Q-Day is the one where nothing happens"], guest: ["陶润洲，马里兰大学", "Runzhou Tao, University of Maryland"], xyz: "6b29a654ee39310e2e086500", yt: "eDbblr0NVLk" },
  { ep: "24", date: "2026.08", min: 66, topic: "stable", title: ["10 亿美金 USDGO 的背后，一张全球资金网络", "Behind $1B of USDGO: a global money network"], guest: ["Jason Liu，OSL", "Jason Liu, OSL"], xyz: "6a71ada61b5e24969ce8c0db", yt: "oDk8m6KZ144" },
  { ep: "23", date: "2026.07", min: 98, topic: "cross", title: ["从两个一线视角看非洲 B2B 支付", "African B2B payments, seen from both ends"], guest: ["April，WAKA；Frank", "April, WAKA; Frank"], xyz: "6a45df692e335a35a80cca6a" },
  { ep: "22", date: "2026.04", min: 70, topic: "ai", title: ["Agent 支付？不，是 Agent 银行！", "Agent payments? No, agent banks!"], guest: ["Jay Yu，Pantera Capital", "Jay Yu, Pantera Capital"], xyz: "69d6c110e2c8be3155b8cf87", yt: "onLmv-nknd4" },
  { ep: "21", date: "2026.04", min: 96, topic: "ai", title: ["Stripe 下场，不会杀死 Agent 支付的比赛", "Stripe is in, and the agent-payment race is still on"], guest: ["YQ，AltLayer", "YQ, AltLayer"], xyz: "69d67c3fb977fb2c4770ff52", yt: "hFBP1FR_quY" },
  { ep: "20", date: "2026.03", min: 104, topic: "rwa", title: ["什么样的 RWA，值得被 3.5 万亿资管巨头收购？", "What kind of RWA firm does a $3.5T giant buy?"], guest: ["Shurong Li，Tokeny / Apex Group", "Shurong Li, Tokeny / Apex Group"], xyz: "69ad8daf67e0903f7ae4c818", yt: "xl3P0OFwBz0" },
  { ep: "19", date: "2026.02", min: 126, topic: "ai", title: ["当占领时间线的 OpenClaw 有了钱包", "When OpenClaw got a crypto wallet"], guest: ["Vicky Fu，BlockRun；Zhixian", "Vicky Fu, BlockRun; Zhixian"], xyz: "699d701fde29766da95c7177", yt: "_8QVfu54GV0" },
  { ep: "18", date: "2026.01", min: 78, topic: "stable", title: ["一年处理 15 万亿美元的 Visa，不想被稳定币“杀死”", "Visa moves $15T a year and won’t be killed by stablecoins"], guest: ["Larry Ma，SNZ Holding，前 Visa", "Larry Ma, SNZ Holding, ex-Visa"], xyz: "696a78c3109824f9e1e74606" },
  { ep: "17", date: "2025.12", min: 97, topic: "stable", title: ["我为什么还在做 Web3 支付？AllScale 创始人的年末 Neobank 随想", "Banking the one-person business"], guest: ["Shawn Pang、Khalil Lin，AllScale", "Shawn Pang & Khalil Lin, AllScale"], xyz: "6954d1d02db086f897016131", yt: "e98LZ_FL8YE" },
  { ep: "16", date: "2025.12", min: 76, topic: "rwa", title: ["链上美股“正规军”、百万亿基建试点和华盛顿的阳谋", "On-chain US equities, a $100T pilot and Washington’s plan"], guest: ["郑迪 Didier", "Didier Zheng"], xyz: "6940937d37f52a644e238feb", yt: "OQQSUa8iUs8" },
  { ep: "AMA", date: "2025.12", min: 63, topic: "cross", title: ["在通胀率 200% 的阿根廷用加密支付？替你肉身测试了！", "Paying with crypto in Argentina at 200% inflation: field-tested"], guest: ["Pablo", "Pablo"], xyz: "693663883fec3166cfd84e62" },
  { ep: "15", date: "2025.11", min: 118, topic: "ai", title: ["获 PayPal 和 Coinbase 投资，Kite AI 要给 Agent 发护照？", "Backed by PayPal and Coinbase, Kite AI issues passports to agents"], guest: ["Chi Zhang，Kite AI", "Chi Zhang, Kite AI"], xyz: "691cb1bdcbba038b4231eec9", yt: "xBcS5a21c88" },
  { ep: "14", date: "2025.11", min: 68, topic: "cross", title: ["踩中出海风口，做对 B2B 跨境支付？和 Interlace 聊聊创业心法", "Getting B2B cross-border payments right, with Interlace"], guest: ["Michael Wu，Interlace", "Michael Wu, Interlace"], xyz: "690c8313af4fc00da772db93", yt: "OhegHGSpkTQ" },
  { ep: "13", date: "2025.11", min: 71, topic: "ai", title: ["AI 支付革命已开局，x402 还缺哪块拼图？", "The AI payment revolution has begun. What is x402 missing?"], guest: ["Leo Li，AEON", "Leo Li, AEON"], xyz: "69090640916b26deb6777c8d", yt: "eqQ5mreVsZU" },
  { ep: "12", date: "2025.10", min: 94, topic: "reg", title: ["电诈和人口贩卖背后，链上反洗钱的攻防战", "Behind scams and trafficking: the on-chain AML battle"], guest: ["周亚金，BlockSec", "Dr. Yajin Zhou, BlockSec"], xyz: "68fda3f4083a71a4eb43641a", yt: "ZmgH6gSAgvw" },
  { ep: "11", date: "2025.10", min: 93, topic: "stable", title: ["百亿爆仓惊魂夜后，再来谈谈 USDe", "After the $10B liquidation night, let’s talk USDe again"], guest: ["Albert；郑迪 Didier", "Albert; Didier Zheng"], xyz: "68f28022456ffec65e4e2463", yt: "VB5TWN4dHVA" },
  { ep: "10", date: "2025.09", min: 46, topic: "ai", title: ["Agentic Commerce 智能体电商时代，AI 如何重塑购物体验", "Agentic commerce: how AI is reshaping shopping"], guest: ["Hassan，PayPal", "Hassan, PayPal"], xyz: "68ca5e20a56ca3e0c4ddcfd4", yt: "NsXDFh3zup8" },
  { ep: "09", date: "2025.09", min: 66, topic: "cross", title: ["Vibe Coding 时代，独立开发者出海如何收款", "How indie developers get paid globally in the vibe-coding era"], guest: ["Opacity，SetupYourPay", "Opacity, SetupYourPay"], xyz: "68c2a0c1a56ca3e0c4e80026", yt: "didFFy4LYcw" },
  { ep: "08", date: "2025.08", min: 73, topic: "reg", title: ["香港资深合规官解读稳定币监管", "A senior Hong Kong compliance officer decodes stablecoin rules"], guest: ["Jacky，KUN Global", "Jacky, KUN Global"], xyz: "68a3c20c42cc2798e73ce47d", yt: "b4q9aw1E5Ck" },
  { ep: "串台", epEn: "Collab", date: "2025.08", min: 68, topic: "stable", title: ["大航海时代，离岸人民币稳定币的野望", "The ambition of offshore RMB stablecoins"], guest: ["元杰，Conflux", "Yuanjie, Conflux"], xyz: "68a0873b42cc2798e7e0f733" },
  { ep: "07", date: "2025.08", min: 76, topic: "ai", title: ["从加密货币的扫码聚合支付，到 AI 时代的星辰大海", "From crypto QR payments to the AI frontier"], guest: ["Eddie Li，AEON", "Eddie Li, AEON"], xyz: "6899b8ae20a2906a4dfb1290", yt: "HRNoVlGJTnw" },
  { ep: "06", date: "2025.07", min: 98, topic: "rwa", title: ["美股链上转生的奇妙异世界", "The strange new world of on-chain US stocks"], guest: ["郑迪 Didier；Sherry Zhu，富途；Zixi Zhu，Stable Stocks", "Didier Zheng; Sherry Zhu, Futu; Zixi Zhu, Stable Stocks"], xyz: "688155b7a12f9ff06ab5b0db", yt: "ZKQ5eW35gVM" },
  { ep: "05", date: "2025.07", min: 70, topic: "cross", title: ["一份中东北非跨境支付作战地图", "A battle map of MENA cross-border payments"], guest: ["Essay Zhu，PayerMax", "Essay Zhu, PayerMax"], yt: "z-oZRxkx5nQ" },
  { ep: "04", date: "2025.07", min: 65, topic: "stable", title: ["踏足稳定币前，听听做了 12 年支付的这家欧洲银行怎么说", "Before stablecoins, hear from a European bank 12 years into payments"], guest: ["罗大纲，Banking Circle", "Dagang Luo, Banking Circle"], yt: "mGY0BznSJVw" },
  { ep: "03", date: "2025", min: 60, topic: "cross", title: ["巨头抢滩时，他帮华人商家用稳定币闯亚非拉", "Helping Chinese merchants use stablecoins across the Global South"], guest: ["Claudio，KODO Finance", "Claudio, KODO Finance"], yt: "LYr5LimiSv4" },
  { ep: "02", date: "2025.06", min: 92, topic: "stable", title: ["为什么我们看好稳定币前景，但未必看好 Circle", "Why we’re bullish on stablecoins but not necessarily on Circle"], guest: ["郑迪 Didier", "Didier Zheng"], xyz: "684707316dbe9284e79fdb6e", yt: "Tev2gmzvYLo" },
  { ep: "01", date: "2025.06", min: 73, topic: "cross", title: ["拿到 Circle 投资，这位哥伦比亚大哥在拉美做稳定币创业", "A Circle-backed Colombian founder building stablecoin payments in LATAM"], guest: ["Felipe Montes，Kravata（英文节目）", "Felipe Montes, Kravata (in English)"], xyz: "684028e138dcc57c64882d0b", yt: "sn6lWPvh1CI" },
];

const TOPICS = { all: ["全部", "All"], stable: ["稳定币", "Stablecoins"], ai: ["AI 与 Agent", "AI & agents"], cross: ["跨境支付", "Cross-border"], rwa: ["资产上链", "RWA"], reg: ["合规安全", "Compliance"] };

// 头衔以录制时为准。img 对应 img/guest-<img>.webp
const GUESTS = [
  { img: "jay-yu", name: "Jay Yu", org: "Pantera Capital", role: ["投资人", "Investor"], ep: "22" },
  { img: "hassan", name: "Hassan", org: "PayPal", role: ["AI 与新兴业务负责人", "Head of AI & Emerging Business"], ep: "10" },
  { img: "jason-liu", name: "Jason Liu", org: "OSL Group", role: ["稳定币与全球交易所负责人", "Head of Stablecoins & Global Exchange"], ep: "24" },
  { img: "essay-zhu", name: "Essay Zhu", org: "PayerMax", role: ["首席运营官", "Chief Operating Officer"], ep: "05" },
  { img: "sherry-zhu", name: "Sherry Zhu", org: "Futu 富途", role: ["数字资产全球负责人", "Global Head of Digital Assets"], ep: "06" },
  { img: "shurong-li", name: "Shurong Li", org: "Tokeny / Apex", role: ["市场负责人", "Head of Marketing"], ep: "20" },
  { img: "vicky-fu", name: "Vicky Fu", org: "BlockRun", role: ["创始人，前 Circle", "Founder, ex-Circle"], ep: "19" },
  { img: "chi-zhang", name: "Chi Zhang", org: "Kite AI", role: ["联合创始人兼 CEO", "Co-founder & CEO"], ep: "15" },
  { img: "michael-wu", name: "Michael Wu", org: "Interlace", role: ["创始人兼 CEO", "Founder & CEO"], ep: "14" },
  { img: "yq", name: "YQ", org: "AltLayer", role: ["联合创始人", "Co-founder"], ep: "21" },
  { img: "yajin-zhou", name: "周亚金", nameEn: "Dr. Yajin Zhou", org: "BlockSec", role: ["联合创始人，区块链安全教授", "Co-founder, security professor"], ep: "12" },
  { img: "jacky", name: "Jacky", org: "KUN Global", role: ["首席合规官，前香港证监会", "CCO, ex-Hong Kong SFC"], ep: "08" },
  { img: "leo-li", name: "Leo Li", org: "AEON", role: ["联合创始人兼 CTO", "Co-founder & CTO"], ep: "13" },
  { img: "felipe-montes", name: "Felipe Montes", org: "Kravata", role: ["联合创始人", "Co-founder"], ep: "01" },
  { img: "shawn-pang", name: "Shawn Pang", org: "AllScale", role: ["联合创始人兼 CEO", "Co-founder & CEO"], ep: "17" },
];

const EVENTS = [
  { date: ["2026 年 6 月 2–4 日", "Jun 2–4, 2026"], name: "Money20/20 Europe", place: ["阿姆斯特丹", "Amsterdam"], as: ["媒体合作伙伴", "Media partner"], url: "https://europe.money2020.com/" },
  { date: ["2026 年 5 月 19–20 日", "May 19–20, 2026"], name: "StableCon EMEA 2026", place: ["阿姆斯特丹", "Amsterdam"], as: ["媒体合作伙伴", "Media partner"], url: "https://stablecon.com/" },
  { date: ["2026 年 4 月 28–30 日", "Apr 28–30, 2026"], name: "Stripe Sessions", place: ["旧金山", "San Francisco"], as: ["参会", "Attending"], url: "https://stripesessions.com/" },
  { date: ["2026 年 4 月 21–23 日", "Apr 21–23, 2026"], name: "Money20/20 Asia", place: ["曼谷", "Bangkok"], as: ["媒体合作伙伴", "Media partner"], url: "https://asia.money2020.com/" },
  { date: ["2026 年 3 月 1–7 日", "Mar 1–7, 2026"], name: "UK AI Agent Hackathon EP4 × OpenClaw", place: ["伦敦", "London"], as: ["媒体合作伙伴", "Media partner"], url: "https://dev.events/conferences/uk-ai-agent-hackathon-ep-4-x-open-claw-zhd-l5po" },
  { date: ["2025 年 11 月 4 日", "Nov 4, 2025"], name: "Finternet 2025", place: ["香港", "Hong Kong"], as: ["媒体合作伙伴", "Media partner"], url: "https://finternet.asia/" },
];

const PARTNERS = [
  ["OSL", "https://osl.com/"], ["Interlace", "https://interlace.club/"], ["CUHK FMBA Web3", "https://www.baf.cuhk.edu.hk/"], ["Imperial AI Society", "https://www.imperialaisociety.com/"],
  ["BlockSec", "https://blocksec.com/"], ["Cobo", "https://cobo.com/"], ["StableCon", "https://stablecon.com/"], ["Money20/20", "https://money2020.com/"],
];
