/*
 * Design: "金融报刊" Editorial Finance — Neo-Editorial
 * Charcoal #1A1A1A, Gold #E8C95A, Teal #1A5C5C, Cream #FFFDF5
 * Layout: newspaper-style multi-column, asymmetric hero, thin gold separators
 * Typography: Playfair Display (headings), Source Sans 3 + Noto Sans SC (body), DM Mono (data)
 */

import { useLang } from "@/contexts/LanguageContext";
import { useInView } from "@/hooks/useInView";
import { useCountUp } from "@/hooks/useCountUp";
import {
  BRAND,
  IMAGES,
  METRICS,
  HOSTS,
  AUDIENCE_TAGS,
  GUEST_CATEGORIES,
  PLATFORMS,
  B2B_SERVICES,
  EPISODES,
  type Episode,
} from "@/lib/data";
import {
  Mic,
  Play,
  BarChart3,
  Eye,
  Users,
  Crown,
  ExternalLink,
  Mail,
  Globe,
  ArrowUpRight,
  Network,
  Handshake,
  ShieldCheck,
  Headphones,
  BookOpen,
  Video,
  MessageCircle,
  Settings,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";

/* ─── Icon map ─── */
const METRIC_ICONS: Record<string, React.ReactNode> = {
  mic: <Mic className="w-5 h-5" />,
  play: <Play className="w-5 h-5" />,
  chart: <BarChart3 className="w-5 h-5" />,
  eye: <Eye className="w-5 h-5" />,
  users: <Users className="w-5 h-5" />,
  crown: <Crown className="w-5 h-5" />,
};

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  network: <Network className="w-6 h-6" />,
  handshake: <Handshake className="w-6 h-6" />,
  shield: <ShieldCheck className="w-6 h-6" />,
};

const PLATFORM_ICONS: Record<string, React.ReactNode> = {
  podcast: <Headphones className="w-4 h-4" />,
  article: <BookOpen className="w-4 h-4" />,
  video: <Video className="w-4 h-4" />,
  social: <MessageCircle className="w-4 h-4" />,
};

/* ─── Metric Card (used in hero sidebar) ─── */
function MetricCard({ value, label }: { value: string; label: string }) {
  const { ref, isInView } = useInView(0.3);
  const displayed = useCountUp(value, isInView);
  return (
    <div ref={ref} className="py-2">
      <div className="metric-number text-2xl md:text-3xl font-medium text-[#1A1A1A]">
        {displayed}
      </div>
      <div className="text-xs text-[#888] mt-1 tracking-wide">
        {label}
      </div>
    </div>
  );
}

/* ─── Featured Episode Card (with image) ─── */
function FeaturedEpisodeCard({ episode, lang }: { episode: Episode; lang: "zh" | "en" }) {
  const title = episode.title[lang];
  let primaryUrl = "#";
  if (lang === "zh") {
    primaryUrl = episode.xiaoyuzhouUrl || episode.youtubeUrl || "#";
  } else {
    primaryUrl = episode.youtubeUrl || episode.appleUrl || "#";
  }

  return (
    <motion.a
      href={primaryUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group block overflow-hidden border border-[#e8e4dc] bg-white hover:border-[#E8C95A] transition-all"
    >
      {episode.imageUrl && (
        <div className="relative aspect-video overflow-hidden bg-[#f0ede6]">
          <img
            src={episode.imageUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <span className="absolute bottom-3 left-3 metric-number text-xs text-white/90 tracking-wider bg-black/30 px-2 py-0.5 backdrop-blur-sm">
            {episode.ep}
          </span>
        </div>
      )}
      <div className="p-4">
        <h3 className="text-sm md:text-base font-medium text-[#1A1A1A] group-hover:text-[#1A5C5C] transition-colors leading-snug mb-2 line-clamp-2">
          {title}
        </h3>
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            {episode.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-2 py-0.5 border border-[#e0dcd4] text-[#888] rounded-sm tracking-wide"
              >
                {tag}
              </span>
            ))}
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#ccc] group-hover:text-[#E8C95A] transition-colors" />
        </div>
      </div>
    </motion.a>
  );
}

/* ─── Episode Row (text-only, for non-featured episodes) ─── */
function EpisodeRow({ episode, index, lang }: { episode: Episode; index: number; lang: "zh" | "en" }) {
  const title = episode.title[lang];
  let primaryUrl = "#";
  if (lang === "zh") {
    primaryUrl = episode.xiaoyuzhouUrl || episode.youtubeUrl || "#";
  } else {
    primaryUrl = episode.youtubeUrl || episode.appleUrl || "#";
  }

  return (
    <motion.a
      href={primaryUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.03, duration: 0.4 }}
      className="group flex items-center gap-4 md:gap-6 py-4 px-4 border-b border-[#e8e4dc] hover:bg-[#faf8f3] transition-colors"
    >
      <span className="metric-number text-xs text-[#999] w-12 shrink-0 tracking-wider">
        {episode.ep}
      </span>
      <span className="flex-1 text-[#1A1A1A] group-hover:text-[#1A5C5C] transition-colors text-sm md:text-base leading-relaxed">
        {title}
        {episode.lang && (
          <span className="ml-2 text-[10px] px-1.5 py-0.5 bg-[#E8C95A]/15 text-[#b89a30] rounded font-medium uppercase tracking-wider">
            {episode.lang}
          </span>
        )}
      </span>
      <div className="flex items-center gap-2 shrink-0">
        {episode.tags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className="hidden md:inline text-[10px] px-2 py-0.5 border border-[#e0dcd4] text-[#888] rounded-sm tracking-wide"
          >
            {tag}
          </span>
        ))}
        <ArrowUpRight className="w-4 h-4 text-[#ccc] group-hover:text-[#E8C95A] transition-colors" />
      </div>
    </motion.a>
  );
}

/* ─── Section Heading ─── */
function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-4 mb-3">
        <div className="w-8 h-[2px] bg-[#E8C95A]" />
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-[#1A1A1A] tracking-tight">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="text-[#666] text-base md:text-lg ml-12 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  const { lang, toggleLang, t } = useLang();
  const [showAll, setShowAll] = useState(false);
  const { user } = useAuth();

  // Separate featured episodes (with images) from the rest
  const featuredEpisodes = EPISODES.filter((ep) => ep.imageUrl);
  const allEpisodes = EPISODES;
  const displayedEpisodes = showAll ? allEpisodes : allEpisodes.slice(0, 8);
  const remainingCount = allEpisodes.length - 8;

  return (
    <div className="min-h-screen bg-[#FDFCF8]">
      {/* ═══ NAV ═══ */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FDFCF8]/90 backdrop-blur-md border-b border-[#e8e4dc]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={IMAGES.logoSquareNew}
              alt="支无不言"
              className="h-10 w-10 rounded-md"
            />
            <span className="hidden sm:block text-base font-semibold text-[#1A1A1A] tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              {lang === "zh" ? "支无不言" : "PodOur2Cents"}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#about" className="hidden md:block text-sm text-[#555] hover:text-[#1A1A1A] transition-colors">
              {lang === "zh" ? "关于" : "About"}
            </a>
            <a href="#episodes" className="hidden md:block text-sm text-[#555] hover:text-[#1A1A1A] transition-colors">
              {lang === "zh" ? "节目" : "Episodes"}
            </a>
            <Link href="/articles">
              <span className="hidden md:block text-sm text-[#555] hover:text-[#1A1A1A] transition-colors cursor-pointer">
                {lang === "zh" ? "文章" : "Articles"}
              </span>
            </Link>
            <a href="#services" className="hidden md:block text-sm text-[#555] hover:text-[#1A1A1A] transition-colors">
              {lang === "zh" ? "服务" : "Services"}
            </a>
            <a href="#contact" className="hidden md:block text-sm text-[#555] hover:text-[#1A1A1A] transition-colors">
              {lang === "zh" ? "联系" : "Contact"}
            </a>
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 text-sm px-3 py-1.5 border border-[#d4d0c8] rounded-sm hover:border-[#E8C95A] hover:text-[#1A5C5C] transition-all"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === "zh" ? "EN" : "中文"}
            </button>
            {user?.role === "admin" && (
              <Link href="/admin/articles">
                <span className="flex items-center gap-1.5 text-sm px-3 py-1.5 bg-[#1A1A1A] text-white rounded-sm hover:bg-[#333] transition-colors cursor-pointer">
                  <Settings className="w-3.5 h-3.5" />
                  {lang === "zh" ? "管理" : "Admin"}
                </span>
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* ═══ HERO ═══ */}
      <section
        className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden"
        style={{
          backgroundImage: `url(${IMAGES.heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-start">
            {/* Left: 3 cols */}
            <div className="md:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-xs tracking-[0.3em] text-[#999] uppercase mb-4 font-medium">
                  {lang === "zh" ? "独立媒体 · 播客 · 专栏" : "Independent Media · Podcast · Column"}
                </p>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] leading-[1.15] mb-6 tracking-tight">
                  {t(BRAND.tagline)}
                </h1>
                <p className="text-lg md:text-xl text-[#555] leading-relaxed max-w-xl mb-8">
                  {t(BRAND.slogan)}
                </p>
                <div className="flex flex-wrap gap-3">
                  {lang === "zh" ? (
                    <>
                      <a
                        href={BRAND.links.xiaoyuzhou}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1A1A1A] text-white text-sm font-medium hover:bg-[#333] transition-colors"
                      >
                        <Headphones className="w-4 h-4" />
                        小宇宙收听
                      </a>
                      <a
                        href={BRAND.links.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#1A1A1A] text-[#1A1A1A] text-sm font-medium hover:bg-[#1A1A1A] hover:text-white transition-colors"
                      >
                        <Video className="w-4 h-4" />
                        YouTube
                      </a>
                    </>
                  ) : (
                    <>
                      <a
                        href={BRAND.links.apple}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1A1A1A] text-white text-sm font-medium hover:bg-[#333] transition-colors"
                      >
                        <Headphones className="w-4 h-4" />
                        Apple Podcasts
                      </a>
                      <a
                        href={BRAND.links.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#1A1A1A] text-[#1A1A1A] text-sm font-medium hover:bg-[#1A1A1A] hover:text-white transition-colors"
                      >
                        <Video className="w-4 h-4" />
                        YouTube
                      </a>
                    </>
                  )}
                </div>
              </motion.div>
            </div>
            {/* Right: 2 cols — Key metrics */}
            <div className="md:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white/70 backdrop-blur-sm border border-[#e8e4dc] p-6"
              >
                <p className="text-xs tracking-[0.2em] text-[#999] uppercase mb-4 font-medium">
                  {lang === "zh" ? "核心数据" : "Key Metrics"}
                </p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                  {METRICS.map((m) => (
                    <MetricCard key={m.icon} value={m.value} label={t(m.label)} />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ EDITORIAL SEPARATOR ═══ */}
      <div className="editorial-separator" />

      {/* ═══ ABOUT ═══ */}
      <section id="about" className="py-20 md:py-28">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <SectionHeading
            title={lang === "zh" ? "关于我们" : "About Us"}
            subtitle={lang === "zh" ? "一档聚焦区块链支付与稳定币的中文独立媒体" : "An independent Chinese-language media outlet on blockchain payments"}
          />

          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            {/* Description */}
            <div>
              <p className="text-[#444] text-base md:text-lg leading-[1.8] mb-8">
                {t(BRAND.description)}
              </p>
              {/* Platforms */}
              <div>
                <p className="text-xs tracking-[0.2em] text-[#999] uppercase mb-4 font-medium">
                  {lang === "zh" ? "全平台分发" : "Available On"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {PLATFORMS.map((p) => {
                    const cls = "inline-flex items-center gap-1.5 text-xs px-3 py-1.5 border border-[#e0dcd4] text-[#666] hover:border-[#E8C95A] hover:text-[#1A5C5C] transition-all rounded-sm";
                    if (!('url' in p) || !p.url) {
                      return (
                        <span key={t(p.name)} className={cls}>
                          {PLATFORM_ICONS[p.type]}
                          {t(p.name)}
                        </span>
                      );
                    }
                    return (
                      <a
                        key={p.url + t(p.name)}
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cls}
                      >
                        {PLATFORM_ICONS[p.type]}
                        {t(p.name)}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Hosts */}
            <div className="space-y-8">
              <p className="text-xs tracking-[0.2em] text-[#999] uppercase font-medium">
                {lang === "zh" ? "主理人" : "Hosts"}
              </p>
              {HOSTS.map((host) => (
                <div key={host.name} className="flex gap-4">
                  <div className="w-1 bg-[#E8C95A] shrink-0 rounded-full" />
                  <div>
                    <h3 className="text-lg font-semibold text-[#1A1A1A] mb-0.5" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                      {host.name}
                    </h3>
                    <p className="text-xs text-[#E8C95A] tracking-wide uppercase mb-2 font-medium">
                      {t(host.role)}
                    </p>
                    <p className="text-sm text-[#555] leading-relaxed">
                      {t(host.bio)}
                    </p>
                    {host.social.x && (
                      <a
                        href={`https://x.com/${host.social.x}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#999] hover:text-[#1A5C5C] mt-2 transition-colors"
                      >
                        @{host.social.x}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="editorial-separator" />

      {/* ═══ AUDIENCE ═══ */}
      <section className="py-20 md:py-28 bg-[#FAFAF6]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <SectionHeading
            title={lang === "zh" ? "听众覆盖" : "Audience Reach"}
            subtitle={lang === "zh" ? "覆盖支付、金融科技、加密与投资领域的专业人士" : "Reaching professionals across payments, fintech, crypto and investment"}
          />

          <div className="flex flex-wrap gap-3">
            {(lang === "zh" ? AUDIENCE_TAGS.zh : AUDIENCE_TAGS.en).map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 text-sm border border-[#d4d0c8] text-[#555] hover:border-[#E8C95A] hover:bg-[#E8C95A]/5 transition-all cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Guest categories */}
          <div className="mt-16">
            <p className="text-xs tracking-[0.2em] text-[#999] uppercase mb-6 font-medium">
              {lang === "zh" ? "往期嘉宾来自" : "Past Guests From"}
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {GUEST_CATEGORIES.map((gc) => (
                <div key={gc.names} className="border-l-2 border-[#E8C95A] pl-4">
                  <p className="text-xs text-[#999] uppercase tracking-wide mb-1 font-medium">
                    {t(gc.category)}
                  </p>
                  <p className="text-sm text-[#444]">{gc.names}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="editorial-separator" />

      {/* ═══ EPISODES ═══ */}
      <section id="episodes" className="py-20 md:py-28">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <SectionHeading
            title={lang === "zh" ? "节目目录" : "Episode Index"}
            subtitle={lang === "zh"
              ? "点击跳转收听 · 中文版链接至小宇宙"
              : "Click to listen · Links to YouTube"
            }
          />

          {/* Featured episodes with images — magazine-style grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-10">
            {featuredEpisodes.map((ep) => (
              <FeaturedEpisodeCard key={ep.ep} episode={ep} lang={lang} />
            ))}
          </div>

          {/* All episodes table */}
          <div className="border border-[#e8e4dc] bg-white">
            {/* Header */}
            <div className="flex items-center gap-4 md:gap-6 py-3 px-4 border-b border-[#e8e4dc] bg-[#FAFAF6]">
              <span className="metric-number text-[10px] text-[#999] w-12 shrink-0 tracking-[0.2em] uppercase">
                {lang === "zh" ? "期号" : "EP#"}
              </span>
              <span className="flex-1 text-[10px] text-[#999] tracking-[0.2em] uppercase">
                {lang === "zh" ? "标题" : "Title"}
              </span>
              <span className="text-[10px] text-[#999] tracking-[0.2em] uppercase hidden md:block">
                {lang === "zh" ? "标签" : "Tags"}
              </span>
            </div>
            {/* Rows */}
            {displayedEpisodes.map((ep, i) => (
              <EpisodeRow key={ep.ep} episode={ep} index={i} lang={lang} />
            ))}
          </div>

          {/* Show more button */}
          {!showAll && remainingCount > 0 && (
            <div className="text-center mt-6">
              <button
                onClick={() => setShowAll(true)}
                className="inline-flex items-center gap-2 text-sm text-[#888] hover:text-[#1A5C5C] transition-colors border-b border-dashed border-[#ccc] hover:border-[#1A5C5C] pb-0.5"
              >
                {lang === "zh" ? `展开全部 ${allEpisodes.length} 期` : `Show all ${allEpisodes.length} episodes`}
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="editorial-separator" />

      {/* ═══ B2B SERVICES ═══ */}
      <section id="services" className="py-20 md:py-28 bg-[#FAFAF6]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <SectionHeading
            title={lang === "zh" ? "企业服务" : "B2B Services"}
            subtitle={lang === "zh"
              ? "除内容创作外，我们也为企业提供以下专业服务"
              : "Beyond content creation, we also offer the following professional services"
            }
          />

          <div className="grid md:grid-cols-3 gap-8">
            {B2B_SERVICES.map((svc) => (
              <motion.div
                key={t(svc.title)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white border border-[#e8e4dc] p-8 hover:border-[#E8C95A] transition-colors group"
              >
                <div className="w-10 h-10 flex items-center justify-center border border-[#e8e4dc] text-[#999] group-hover:border-[#E8C95A] group-hover:text-[#E8C95A] transition-colors mb-5">
                  {SERVICE_ICONS[svc.icon]}
                </div>
                <h3 className="text-lg font-semibold text-[#1A1A1A] mb-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  {t(svc.title)}
                </h3>
                <p className="text-sm text-[#666] leading-relaxed">
                  {t(svc.desc)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section
        id="contact"
        className="relative py-20 md:py-28 overflow-hidden"
        style={{
          backgroundImage: `url(${IMAGES.ctaBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#1A1A1A]/85" />
        <div className="relative max-w-[1280px] mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs tracking-[0.3em] text-[#E8C95A] uppercase mb-4 font-medium">
              {lang === "zh" ? "商务合作" : "Business Inquiry"}
            </p>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {lang === "zh" ? "让我们开始对话" : "Let's Start a Conversation"}
            </h2>
            <p className="text-[#aaa] text-base md:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
              {lang === "zh"
                ? "无论是内容合作、品牌赞助，还是企业服务需求，欢迎与我们联系。"
                : "Whether it's content collaboration, brand sponsorship, or enterprise services — we'd love to hear from you."}
            </p>
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-2 px-8 py-3 bg-[#E8C95A] text-[#1A1A1A] text-sm font-semibold hover:bg-[#d4b84e] transition-colors tracking-wide"
            >
              <Mail className="w-4 h-4" />
              {BRAND.email}
            </a>
          </motion.div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="py-12 border-t border-[#e8e4dc]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src={IMAGES.logoSquareNew} alt="支无不言" className="h-8 w-8 rounded-sm" />
              <span className="text-xs text-[#999]">
                &copy; {new Date().getFullYear()} PodOur2Cents. All rights reserved.
              </span>
            </div>
            <div className="flex items-center gap-4">
              {[
                { label: "X", url: BRAND.links.twitter },
                { label: "YouTube", url: BRAND.links.youtube },

              ].map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#999] hover:text-[#1A5C5C] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
