import { useLang } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import { IMAGES, BRAND } from "@/lib/data";
import {
  ArrowLeft,
  Globe,
  FileText,
  BookOpen,
  Newspaper,
  ExternalLink,
  Calendar,
  Tag,
} from "lucide-react";
import { Link, useParams } from "wouter";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const TYPE_CONFIG: Record<string, { zh: string; en: string }> = {
  transcript: { zh: "播客文稿", en: "Podcast Transcript" },
  article: { zh: "专栏文章", en: "Column Article" },
  news: { zh: "新闻评论", en: "News Commentary" },
};

/** Small external link icon buttons at article bottom */
function ExternalLinks({
  news,
  twitter,
  wechat,
  lang,
}: {
  news?: string | null;
  twitter?: string | null;
  wechat?: string | null;
  lang: "zh" | "en";
}) {
  const links = [
    { url: news, label: lang === "zh" ? "新闻原文" : "News Source", icon: "📰" },
    { url: twitter, label: "Twitter / X", icon: "𝕏" },
    { url: wechat, label: lang === "zh" ? "微信公众号" : "WeChat", icon: "💬" },
  ].filter((l) => l.url);

  if (links.length === 0) return null;

  return (
    <div className="mt-12 pt-8 border-t border-[#e8e4dc]">
      <p className="text-xs tracking-[0.2em] text-[#999] uppercase mb-4 font-medium">
        {lang === "zh" ? "同步发布于" : "Also Published On"}
      </p>
      <div className="flex flex-wrap gap-3">
        {links.map((link) => (
          <a
            key={link.url}
            href={link.url!}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#e0dcd4] text-sm text-[#555] hover:border-[#E8C95A] hover:text-[#1A5C5C] transition-all rounded-sm"
          >
            <span className="text-base">{link.icon}</span>
            {link.label}
            <ExternalLink className="w-3 h-3" />
          </a>
        ))}
      </div>
    </div>
  );
}

export default function ArticleDetail() {
  const { lang, toggleLang } = useLang();
  const params = useParams<{ slug: string }>();
  const slug = params.slug ?? "";

  const { data: article, isLoading } = trpc.articles.bySlug.useQuery(
    { slug },
    { enabled: !!slug }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FDFCF8]">
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FDFCF8]/90 backdrop-blur-md border-b border-[#e8e4dc]">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-16 flex items-center">
            <div className="h-10 w-10 bg-[#e8e4dc] rounded-md animate-pulse" />
          </div>
        </nav>
        <div className="max-w-[800px] mx-auto px-4 md:px-8 pt-32">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-[#e8e4dc] rounded w-1/4" />
            <div className="h-8 bg-[#e8e4dc] rounded w-3/4" />
            <div className="h-4 bg-[#e8e4dc] rounded w-full" />
            <div className="h-4 bg-[#e8e4dc] rounded w-5/6" />
          </div>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-[#FDFCF8] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-[#1A1A1A] mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            {lang === "zh" ? "文章未找到" : "Article Not Found"}
          </h2>
          <p className="text-[#666] mb-6">
            {lang === "zh" ? "该文章可能已被删除或尚未发布" : "This article may have been removed or is not yet published"}
          </p>
          <Link href="/articles">
            <span className="inline-flex items-center gap-2 text-sm text-[#1A5C5C] hover:text-[#E8C95A] transition-colors cursor-pointer">
              <ArrowLeft className="w-4 h-4" />
              {lang === "zh" ? "返回文章列表" : "Back to Articles"}
            </span>
          </Link>
        </div>
      </div>
    );
  }

  const typeInfo = TYPE_CONFIG[article.type] || TYPE_CONFIG.article;
  const title = lang === "en" && article.titleEn ? article.titleEn : article.titleZh;
  const content = lang === "en" && article.contentEn ? article.contentEn : article.contentZh;
  const tags = article.tags ? (() => { try { return JSON.parse(article.tags); } catch { return []; } })() : [];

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
            <Link href="/articles">
              <span className="hidden md:block text-sm text-[#555] hover:text-[#1A1A1A] transition-colors cursor-pointer">
                {lang === "zh" ? "文章" : "Articles"}
              </span>
            </Link>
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

      {/* Article */}
      <article className="pt-24 pb-20 md:pt-28 md:pb-28">
        <div className="max-w-[800px] mx-auto px-4 md:px-8">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link href="/articles">
              <span className="inline-flex items-center gap-1.5 text-sm text-[#999] hover:text-[#1A5C5C] transition-colors cursor-pointer">
                <ArrowLeft className="w-3.5 h-3.5" />
                {lang === "zh" ? "返回文章列表" : "Back to Articles"}
              </span>
            </Link>
          </div>

          {/* Cover image */}
          {article.coverImage && (
            <div className="mb-8 overflow-hidden">
              <img
                src={article.coverImage}
                alt={title}
                className="w-full aspect-video object-cover"
              />
            </div>
          )}

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 bg-[#E8C95A]/10 text-[#b89a30] rounded-sm tracking-wide uppercase font-medium">
              {lang === "zh" ? typeInfo.zh : typeInfo.en}
            </span>
            {article.episodeId && (
              <span className="text-[10px] metric-number text-[#999] tracking-wider bg-[#f0ede6] px-2 py-0.5 rounded-sm">
                {article.episodeId}
              </span>
            )}
            {article.publishedAt && (
              <span className="inline-flex items-center gap-1 text-xs text-[#999]">
                <Calendar className="w-3 h-3" />
                {new Date(article.publishedAt).toLocaleDateString(
                  lang === "zh" ? "zh-CN" : "en-US",
                  { year: "numeric", month: "long", day: "numeric" }
                )}
              </span>
            )}
          </div>

          {/* Title */}
          <h1
            className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#1A1A1A] leading-tight mb-6 tracking-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {title}
          </h1>

          {/* Language notice */}
          {lang === "en" && !article.contentEn && (
            <div className="bg-[#E8C95A]/10 border border-[#E8C95A]/30 px-4 py-3 mb-8 text-sm text-[#b89a30]">
              English translation is not yet available. Showing Chinese content.
            </div>
          )}

          {/* Content */}
          <div className="prose prose-lg max-w-none
            prose-headings:font-semibold prose-headings:text-[#1A1A1A] prose-headings:tracking-tight
            prose-p:text-[#444] prose-p:leading-[1.8]
            prose-a:text-[#1A5C5C] prose-a:no-underline hover:prose-a:text-[#E8C95A]
            prose-blockquote:border-l-[#E8C95A] prose-blockquote:text-[#666]
            prose-strong:text-[#1A1A1A]
            prose-code:text-[#1A5C5C] prose-code:bg-[#f0ede6] prose-code:px-1 prose-code:py-0.5 prose-code:rounded
            prose-hr:border-[#e8e4dc]
          " style={{ fontFamily: "'Source Sans 3', 'Noto Sans SC', system-ui, sans-serif" }}>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
          </div>

          {/* Tags */}
          {Array.isArray(tags) && tags.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-2">
              <Tag className="w-3.5 h-3.5 text-[#999]" />
              {tags.map((tag: string) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 border border-[#e0dcd4] text-[#666] rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* External links */}
          <ExternalLinks
            news={article.externalLinkNews}
            twitter={article.externalLinkTwitter}
            wechat={article.externalLinkWechat}
            lang={lang}
          />
        </div>
      </article>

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
            <div className="flex items-center gap-4">
              <a
                href={BRAND.links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#999] hover:text-[#1A5C5C] transition-colors"
              >
                X
              </a>
              <a
                href={BRAND.links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#999] hover:text-[#1A5C5C] transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
