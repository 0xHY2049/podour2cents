/*
 * Design: "温暖对话" Warm Dialogue — Humanist Tech
 * Brand: Gold #E8C95A + Teal #1A5C5C + Cream #FFFDF5
 * Typography: Sora (headings) + DM Sans / Noto Sans SC (body) + Space Mono (data)
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic, Play, BarChart3, Eye, Users, Crown,
  Mail, ExternalLink, ChevronDown, ChevronUp,
  Headphones, Globe, Quote, ArrowRight
} from "lucide-react";
import { useInView } from "@/hooks/useInView";
import { useCountUp } from "@/hooks/useCountUp";
import {
  BRAND, IMAGES, METRICS, HOSTS, AUDIENCE_CATEGORIES,
  GUEST_CATEGORIES, PARTNERS, EPISODES
} from "@/lib/data";

/* ─── Navbar ─── */
function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { label: "关于", href: "#about" },
    { label: "数据", href: "#metrics" },
    { label: "剧集", href: "#episodes" },
    { label: "听众", href: "#audience" },
    { label: "合作", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-gold/20">
      <div className="container flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-3">
          <img src={BRAND.logoCutout} alt={BRAND.name} className="h-8" />
        </a>
        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-brand-dark/70 hover:text-brand-teal transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-gold group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <a
            href={BRAND.links.xiaoyuzhou}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-teal text-white text-sm font-medium rounded-lg hover:bg-brand-teal/90 transition-colors"
          >
            <Headphones className="w-4 h-4" />
            立即收听
          </a>
        </div>
        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden p-2">
          <div className="w-5 flex flex-col gap-1">
            <span className={`block h-0.5 bg-brand-dark transition-all ${open ? "rotate-45 translate-y-1.5" : ""}`} />
            <span className={`block h-0.5 bg-brand-dark transition-all ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 bg-brand-dark transition-all ${open ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </div>
        </button>
      </div>
      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-white border-b border-brand-gold/20"
          >
            <div className="container py-4 flex flex-col gap-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-brand-dark/70 py-2"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={BRAND.links.xiaoyuzhou}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-brand-teal text-white text-sm font-medium rounded-lg"
              >
                <Headphones className="w-4 h-4" />
                立即收听
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.heroBg}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/40 to-transparent" />
      </div>

      <div className="container relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-teal/10 rounded-full mb-6">
              <Mic className="w-3.5 h-3.5 text-brand-teal" />
              <span className="text-xs font-medium text-brand-teal tracking-wide uppercase">
                Blockchain Payments Podcast
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-dark leading-tight mb-4"
          >
            支无不言
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="text-lg sm:text-xl font-medium text-brand-teal mb-2"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            OUR TWO CENTS
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
            className="text-base sm:text-lg text-brand-dark/70 leading-relaxed mb-8 max-w-xl"
          >
            {BRAND.taglineCn}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-wrap gap-3"
          >
            <a
              href={BRAND.links.xiaoyuzhou}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-teal text-white font-semibold rounded-lg hover:bg-brand-teal/90 transition-all hover:shadow-lg hover:shadow-brand-teal/20"
            >
              <Headphones className="w-5 h-5" />
              小宇宙收听
            </a>
            <a
              href={BRAND.links.apple}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 text-brand-dark font-semibold rounded-lg border border-brand-gold/30 hover:bg-brand-gold/10 transition-all"
            >
              <Play className="w-5 h-5" />
              Apple Podcast
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── About ─── */
function About() {
  const { ref, isInView } = useInView();

  return (
    <section id="about" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="container" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-0.5 bg-brand-gold" />
              <span className="text-sm font-semibold text-brand-gold tracking-wider uppercase">About Us</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-dark mb-6 leading-tight">
              全球新支付行业
              <br />
              <span className="text-brand-teal">深度对话的入口</span>
            </h2>
            <p className="text-brand-dark/70 leading-relaxed mb-6">
              {BRAND.description}
            </p>

            <div className="flex items-start gap-4 p-4 bg-brand-cream rounded-xl border border-brand-gold/15">
              <Quote className="w-8 h-8 text-brand-gold flex-shrink-0 mt-1" />
              <p className="text-brand-dark/80 italic leading-relaxed">
                "{BRAND.slogan}"
              </p>
            </div>
          </motion.div>

          {/* Right: Hosts */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={IMAGES.aboutBg}
                alt="Global payments network"
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-teal/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white/90 text-sm font-medium">
                  覆盖稳定币、跨境结算、新兴市场支付基础设施、合规与制度设计
                </p>
              </div>
            </div>

            {HOSTS.map((host, i) => (
              <div
                key={host.name}
                className="flex gap-4 p-4 rounded-xl bg-brand-cream/50 border border-brand-gold/10 hover:border-brand-gold/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-brand-teal/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-brand-teal font-bold text-lg">{host.name[0]}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-brand-dark">{host.name}</h4>
                  <p className="text-xs text-brand-teal font-medium mb-1">{host.role}</p>
                  <p className="text-sm text-brand-dark/60 leading-relaxed">{host.bio}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── Metrics ─── */
const iconMap: Record<string, React.ReactNode> = {
  mic: <Mic className="w-6 h-6" />,
  play: <Play className="w-6 h-6" />,
  chart: <BarChart3 className="w-6 h-6" />,
  eye: <Eye className="w-6 h-6" />,
  users: <Users className="w-6 h-6" />,
  crown: <Crown className="w-6 h-6" />,
};

function MetricCard({ metric, isInView, delay }: { metric: typeof METRICS[0]; isInView: boolean; delay: number }) {
  const display = useCountUp(metric.value, isInView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="text-center p-6"
    >
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-teal/10 text-brand-teal mb-3">
        {iconMap[metric.icon]}
      </div>
      <div
        className="text-3xl lg:text-4xl font-bold text-brand-dark mb-1"
        style={{ fontFamily: "'Space Mono', monospace" }}
      >
        {display}
      </div>
      <div className="text-sm text-brand-dark/60 font-medium">{metric.label}</div>
    </motion.div>
  );
}

function Metrics() {
  const { ref, isInView } = useInView();

  return (
    <section id="metrics" className="py-20 lg:py-28 bg-brand-cream relative">
      <div className="container" ref={ref}>
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-0.5 bg-brand-gold" />
            <span className="text-sm font-semibold text-brand-gold tracking-wider uppercase">Key Metrics</span>
            <div className="w-8 h-0.5 bg-brand-gold" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-brand-dark">
            核心数据
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {METRICS.map((m, i) => (
            <MetricCard key={m.label} metric={m} isInView={isInView} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Episodes ─── */
function Episodes() {
  const { ref, isInView } = useInView();
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? EPISODES : EPISODES.slice(0, 8);

  return (
    <section id="episodes" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Decorative image */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-10 pointer-events-none">
        <img src={IMAGES.episodesDecor} alt="" className="w-full h-full object-contain" />
      </div>

      <div className="container relative z-10" ref={ref}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-0.5 bg-brand-gold" />
              <span className="text-sm font-semibold text-brand-gold tracking-wider uppercase">Episodes</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-dark">
              节目列表
            </h2>
          </div>
          <a
            href={BRAND.links.xiaoyuzhou}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-brand-teal hover:underline"
          >
            在小宇宙收听全部 <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {displayed.map((ep, i) => (
            <motion.div
              key={ep.ep}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: Math.min(i * 0.06, 0.5) }}
              className="group flex gap-4 p-4 rounded-xl border border-brand-gold/10 hover:border-brand-gold/30 hover:bg-brand-cream/30 transition-all"
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-brand-teal/8 flex items-center justify-center">
                <span
                  className="text-xs font-bold text-brand-teal"
                  style={{ fontFamily: "'Space Mono', monospace" }}
                >
                  {ep.ep}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-brand-dark text-sm leading-snug mb-2 group-hover:text-brand-teal transition-colors line-clamp-2">
                  {ep.title}
                  {ep.lang && (
                    <span className="ml-2 inline-flex items-center px-1.5 py-0.5 bg-brand-gold/20 text-brand-dark/60 text-[10px] font-bold rounded">
                      {ep.lang}
                    </span>
                  )}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {ep.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-brand-gold/10 text-brand-dark/50 text-[11px] font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {EPISODES.length > 8 && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-brand-teal border border-brand-teal/20 rounded-lg hover:bg-brand-teal/5 transition-colors"
            >
              {showAll ? (
                <>收起 <ChevronUp className="w-4 h-4" /></>
              ) : (
                <>查看全部 {EPISODES.length} 期 <ChevronDown className="w-4 h-4" /></>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── Audience ─── */
function Audience() {
  const { ref, isInView } = useInView();

  return (
    <section id="audience" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={IMAGES.networkIllustration} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-brand-teal/92" />
      </div>

      <div className="container relative z-10" ref={ref}>
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-0.5 bg-brand-gold" />
            <span className="text-sm font-semibold text-brand-gold tracking-wider uppercase">Audience</span>
            <div className="w-8 h-0.5 bg-brand-gold" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3">
            听众画像
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            我们的听众覆盖全球支付、金融与加密生态的核心从业者与决策者
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {AUDIENCE_CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/15 transition-colors"
            >
              <h4 className="font-semibold text-brand-gold text-sm mb-2">{cat.category}</h4>
              <p className="text-white/70 text-sm leading-relaxed">{cat.orgs}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Guests ─── */
function Guests() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Guest categories */}
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-0.5 bg-brand-gold" />
              <span className="text-sm font-semibold text-brand-gold tracking-wider uppercase">Guests</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-dark mb-6">
              嘉宾阵容
            </h2>
            <p className="text-brand-dark/70 leading-relaxed mb-8">
              我们的嘉宾涵盖新支付生态的完整光谱，从传统支付巨头到新兴加密基础设施，从持牌金融机构到前沿 AI 创新者。
            </p>

            <div className="space-y-4">
              {GUEST_CATEGORIES.map((g, i) => (
                <motion.div
                  key={g.category}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-4 items-start"
                >
                  <div className="w-2 h-2 rounded-full bg-brand-gold mt-2 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-brand-dark text-sm">{g.category}</h4>
                    <p className="text-brand-dark/60 text-sm">{g.names}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Partners */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-0.5 bg-brand-gold" />
              <span className="text-sm font-semibold text-brand-gold tracking-wider uppercase">Partners</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-dark mb-6">
              合作品牌
            </h2>
            <p className="text-brand-dark/70 leading-relaxed mb-8">
              我们与行业领先品牌建立了深度内容合作关系。
            </p>

            <div className="grid grid-cols-2 gap-4">
              {PARTNERS.map((p, i) => (
                <motion.div
                  key={p}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  className="flex items-center justify-center p-6 rounded-xl border border-brand-gold/15 bg-brand-cream/30 hover:border-brand-gold/30 transition-colors"
                >
                  <span className="text-lg font-bold text-brand-teal">{p}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA / Contact ─── */
function Contact() {
  const { ref, isInView } = useInView();

  return (
    <section id="contact" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={IMAGES.ctaBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/85 via-brand-dark/75 to-brand-teal/60" />
      </div>

      <div className="container relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            与我们合作
          </h2>
          <p className="text-white/80 leading-relaxed mb-8 text-lg">
            无论是品牌曝光、深度内容合作还是战略合作伙伴关系，我们期待与您一起探索新支付的无限可能。
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-gold text-brand-dark font-semibold rounded-lg hover:bg-brand-gold/90 transition-all hover:shadow-lg hover:shadow-brand-gold/20"
            >
              <Mail className="w-5 h-5" />
              联系我们
            </a>
            <a
              href={BRAND.links.substack}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/15 text-white font-semibold rounded-lg border border-white/20 hover:bg-white/25 transition-all backdrop-blur-sm"
            >
              <Globe className="w-5 h-5" />
              订阅 Newsletter
            </a>
          </div>

          {/* Social links */}
          <div className="flex justify-center gap-6">
            {[
              { label: "小宇宙", href: BRAND.links.xiaoyuzhou },
              { label: "Apple Podcast", href: BRAND.links.apple },
              { label: "YouTube", href: BRAND.links.youtube },
              { label: "X / Twitter", href: BRAND.links.twitter },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 text-sm hover:text-brand-gold transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="py-8 bg-brand-dark">
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src={BRAND.logoCutout} alt={BRAND.name} className="h-6 brightness-0 invert opacity-60" />
          <span className="text-white/40 text-sm">
            © 2025 {BRAND.nameEn}. All rights reserved.
          </span>
        </div>
        <a
          href={`mailto:${BRAND.email}`}
          className="text-white/40 text-sm hover:text-brand-gold transition-colors"
        >
          {BRAND.email}
        </a>
      </div>
    </footer>
  );
}

/* ─── Page ─── */
export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Metrics />
      <Episodes />
      <Audience />
      <Guests />
      <Contact />
      <Footer />
    </div>
  );
}
