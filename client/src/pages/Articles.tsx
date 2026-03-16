import { useLang } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import { IMAGES } from "@/lib/data";
import {
  ArrowUpRight,
  FileText,
  BookOpen,
  Newspaper,
  Globe,
  ArrowLeft,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

const TYPE_CONFIG: Record<string, { zh: string; en: string; icon: React.ReactNode }> = {
  transcript: { zh: "播客文稿", en: "Transcript", icon: <FileText className="w-3 h-3" /> },
  article: { zh: "专栏文章", en: "Article", icon: <BookOpen className="w-3 h-3" /> },
  news: { zh: "新闻评论", en: "News", icon: <Newspaper className="w-3 h-3" /> },
};

export default function Articles() {
  const { lang, toggleLang } = useLang();
  const { data, isLoading } = trpc.articles.list.useQuery({ limit: 50, offset: 0 });

  const articles = data?.items ?? [];

  return (
    <div className="min-h-screen bg-[#FDFCF8]">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FDFCF8]/90 backdrop-blur-md border-b border-[#e8e4dc]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <img
                src={IMAGES.logoSquareNew}
                alt="支无不言"
                className="h-10 w-10 rounded-md cursor-pointer"
              />
            </Link>
            <span
              className="hidden sm:block text-base font-semibold text-[#1A1A1A] tracking-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {lang === "zh" ? "支无不言" : "PodOur2Cents"}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/">
              <span className="hidden md:block text-sm text-[#555] hover:text-[#1A1A1A] transition-colors cursor-pointer">
                {lang === "zh" ? "首页" : "Home"}
              </span>
            </Link>
            <span className="hidden md:block text-sm text-[#1A1A1A] font-medium border-b-2 border-[#E8C95A] pb-0.5">
              {lang === "zh" ? "文章" : "Articles"}
            </span>
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 text-sm px-3 py-1.5 border border-[#d4d0c8] rounded-sm hover:border-[#E8C95A] hover:text-[#1A5C5C] transition-all"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === "zh" ? "EN" : "中文"}
            </button>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="flex items-center gap-4 mb-3">
            <div className="w-8 h-[2px] bg-[#E8C95A]" />
            <h1
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A1A1A] tracking-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {lang === "zh" ? "文章与文稿" : "Articles & Transcripts"}
            </h1>
          </div>
          <p className="text-[#666] text-base md:text-lg ml-12 max-w-2xl leading-relaxed">
            {lang === "zh"
              ? "播客文稿、深度分析与行业评论"
              : "Podcast transcripts, in-depth analysis, and industry commentary"}
          </p>
        </div>
      </section>

      <div className="editorial-separator" />

      {/* Article list */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white border border-[#e8e4dc] p-6 animate-pulse">
                  <div className="h-4 bg-[#e8e4dc] rounded w-1/4 mb-3" />
                  <div className="h-6 bg-[#e8e4dc] rounded w-3/4 mb-2" />
                  <div className="h-4 bg-[#e8e4dc] rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : articles.length === 0 ? (
            <div className="text-center py-20">
              <FileText className="w-12 h-12 text-[#ccc] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                {lang === "zh" ? "暂无文章" : "No articles yet"}
              </h3>
              <p className="text-sm text-[#666]">
                {lang === "zh" ? "敬请期待更多精彩内容" : "Stay tuned for more content"}
              </p>
            </div>
          ) : (
            <div className="space-y-0">
              {articles.map((article, index) => {
                const typeInfo = TYPE_CONFIG[article.type] || TYPE_CONFIG.article;
                const title = lang === "en" && article.titleEn ? article.titleEn : article.titleZh;
                const summary = lang === "en" && article.summaryEn
                  ? article.summaryEn
                  : (article.summaryZh || article.contentZh?.slice(0, 150) + "...");
                const tags = article.tags ? JSON.parse(article.tags) : [];

                return (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                  >
                    <Link href={`/articles/${article.slug}`}>
                      <div className="group flex gap-6 py-6 px-4 border-b border-[#e8e4dc] hover:bg-[#faf8f3] transition-colors cursor-pointer">
                        {/* Cover image (if exists) */}
                        {article.coverImage && (
                          <div className="hidden md:block w-48 h-32 shrink-0 overflow-hidden bg-[#f0ede6]">
                            <img
                              src={article.coverImage}
                              alt={title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                        )}

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 bg-[#E8C95A]/10 text-[#b89a30] rounded-sm tracking-wide uppercase font-medium">
                              {typeInfo.icon}
                              {lang === "zh" ? typeInfo.zh : typeInfo.en}
                            </span>
                            {article.episodeId && (
                              <span className="text-[10px] metric-number text-[#999] tracking-wider">
                                {article.episodeId}
                              </span>
                            )}
                            {article.publishedAt && (
                              <span className="text-[10px] text-[#999]">
                                {new Date(article.publishedAt).toLocaleDateString(
                                  lang === "zh" ? "zh-CN" : "en-US",
                                  { year: "numeric", month: "short", day: "numeric" }
                                )}
                              </span>
                            )}
                          </div>

                          <h3
                            className="text-lg md:text-xl font-semibold text-[#1A1A1A] group-hover:text-[#1A5C5C] transition-colors mb-2 line-clamp-2"
                            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                          >
                            {title}
                          </h3>

                          <p className="text-sm text-[#666] leading-relaxed line-clamp-2 mb-3">
                            {summary}
                          </p>

                          <div className="flex items-center justify-between">
                            <div className="flex gap-1.5">
                              {(Array.isArray(tags) ? tags : []).slice(0, 3).map((tag: string) => (
                                <span
                                  key={tag}
                                  className="text-[10px] px-2 py-0.5 border border-[#e0dcd4] text-[#888] rounded-sm"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-[#ccc] group-hover:text-[#E8C95A] transition-colors shrink-0" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[#e8e4dc]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={IMAGES.logoSquareNew} alt="支无不言" className="h-8 w-8 rounded-sm" />
              <span className="text-xs text-[#999]">
                &copy; {new Date().getFullYear()} PodOur2Cents. All rights reserved.
              </span>
            </div>
            <Link href="/">
              <span className="text-xs text-[#999] hover:text-[#1A5C5C] transition-colors cursor-pointer">
                {lang === "zh" ? "返回首页" : "Back to Home"}
              </span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
