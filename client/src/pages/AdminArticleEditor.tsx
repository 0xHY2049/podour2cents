import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  Save,
  Send,
  Languages,
  Loader2,
  Eye,
  Link as LinkIcon,
  FileText,
  BookOpen,
  Newspaper,
} from "lucide-react";
import { Link, useLocation, useParams } from "wouter";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function AdminArticleEditor() {
  const { user, loading: authLoading } = useAuth({ redirectOnUnauthenticated: true });
  const [, navigate] = useLocation();
  const params = useParams<{ id: string }>();
  const isNew = params.id === "new";
  const articleId = isNew ? null : parseInt(params.id ?? "0", 10);

  // Form state
  const [slug, setSlug] = useState("");
  const [type, setType] = useState<"transcript" | "article" | "news">("article");
  const [titleZh, setTitleZh] = useState("");
  const [contentZh, setContentZh] = useState("");
  const [summaryZh, setSummaryZh] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [contentEn, setContentEn] = useState("");
  const [summaryEn, setSummaryEn] = useState("");
  const [translationReviewed, setTranslationReviewed] = useState(false);
  const [episodeId, setEpisodeId] = useState("");
  const [tags, setTags] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [externalLinkNews, setExternalLinkNews] = useState("");
  const [externalLinkTwitter, setExternalLinkTwitter] = useState("");
  const [externalLinkWechat, setExternalLinkWechat] = useState("");
  const [status, setStatus] = useState<"draft" | "published">("draft");
  const [previewTab, setPreviewTab] = useState<"edit" | "preview">("edit");
  const [previewLang, setPreviewLang] = useState<"zh" | "en">("zh");
  const [translating, setTranslating] = useState(false);

  // Load existing article
  const { data: existingArticle, isLoading: loadingArticle } = trpc.articles.adminGetById.useQuery(
    { id: articleId! },
    { enabled: !!articleId && !!user && user.role === "admin" }
  );

  useEffect(() => {
    if (existingArticle) {
      setSlug(existingArticle.slug);
      setType(existingArticle.type);
      setTitleZh(existingArticle.titleZh);
      setContentZh(existingArticle.contentZh);
      setSummaryZh(existingArticle.summaryZh || "");
      setTitleEn(existingArticle.titleEn || "");
      setContentEn(existingArticle.contentEn || "");
      setSummaryEn(existingArticle.summaryEn || "");
      setTranslationReviewed(existingArticle.translationReviewed);
      setEpisodeId(existingArticle.episodeId || "");
      setTags(existingArticle.tags || "");
      setCoverImage(existingArticle.coverImage || "");
      setExternalLinkNews(existingArticle.externalLinkNews || "");
      setExternalLinkTwitter(existingArticle.externalLinkTwitter || "");
      setExternalLinkWechat(existingArticle.externalLinkWechat || "");
      setStatus(existingArticle.status);
    }
  }, [existingArticle]);

  // Mutations
  const createMutation = trpc.articles.create.useMutation({
    onSuccess: (result) => {
      toast.success("文章创建成功");
      navigate(`/admin/articles/${result.id}`);
    },
    onError: (err) => toast.error(`创建失败: ${err.message}`),
  });

  const updateMutation = trpc.articles.update.useMutation({
    onSuccess: () => toast.success("文章已保存"),
    onError: (err) => toast.error(`保存失败: ${err.message}`),
  });

  const translateMutation = trpc.articles.translate.useMutation({
    onSuccess: (result) => {
      setTitleEn(result.titleEn);
      setContentEn(result.contentEn);
      setSummaryEn(result.summaryEn);
      setTranslationReviewed(false);
      toast.success("AI翻译完成，请审核英文内容");
      setTranslating(false);
    },
    onError: (err) => {
      toast.error(`翻译失败: ${err.message}`);
      setTranslating(false);
    },
  });

  // Auto-generate slug from Chinese title
  const generateSlug = () => {
    if (!titleZh) return;
    const base = titleZh
      .replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .toLowerCase()
      .slice(0, 80);
    const timestamp = Date.now().toString(36);
    setSlug(`${episodeId ? episodeId.toLowerCase() + "-" : ""}${base || timestamp}`);
  };

  const handleSave = (saveStatus?: "draft" | "published") => {
    const finalStatus = saveStatus || status;
    const data = {
      slug,
      type,
      titleZh,
      contentZh,
      summaryZh: summaryZh || null,
      titleEn: titleEn || null,
      contentEn: contentEn || null,
      summaryEn: summaryEn || null,
      translationReviewed,
      episodeId: episodeId || null,
      tags: tags || null,
      coverImage: coverImage || null,
      externalLinkNews: externalLinkNews || null,
      externalLinkTwitter: externalLinkTwitter || null,
      externalLinkWechat: externalLinkWechat || null,
      status: finalStatus,
    };

    if (isNew) {
      createMutation.mutate(data);
    } else if (articleId) {
      updateMutation.mutate({ id: articleId, data });
    }
  };

  const handleTranslate = () => {
    if (!titleZh || !contentZh) {
      toast.error("请先填写中文标题和内容");
      return;
    }
    setTranslating(true);
    translateMutation.mutate({
      titleZh,
      contentZh,
      summaryZh: summaryZh || undefined,
    });
  };

  if (authLoading || (!isNew && loadingArticle)) {
    return (
      <div className="min-h-screen bg-[#FDFCF8] flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-[#999]" />
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-[#FDFCF8] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-[#1A1A1A] mb-2">无权限访问</h2>
          <Link href="/">
            <Button variant="outline">返回首页</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="min-h-screen bg-[#FDFCF8]">
      {/* Header */}
      <div className="border-b border-[#e8e4dc] bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin/articles">
              <button className="flex items-center gap-1.5 text-sm text-[#666] hover:text-[#1A1A1A] transition-colors">
                <ArrowLeft className="w-4 h-4" />
                文章列表
              </button>
            </Link>
            <div className="w-px h-6 bg-[#e8e4dc]" />
            <h1 className="text-lg font-semibold text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              {isNew ? "新建文章" : "编辑文章"}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="gap-2 border-[#d4d0c8]"
              onClick={() => handleSave("draft")}
              disabled={isSaving || !titleZh || !contentZh || !slug}
            >
              <Save className="w-4 h-4" />
              保存草稿
            </Button>
            <Button
              className="gap-2 bg-[#1A5C5C] text-white hover:bg-[#164d4d]"
              onClick={() => handleSave("published")}
              disabled={isSaving || !titleZh || !contentZh || !slug}
            >
              {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              发布
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main content area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Chinese content */}
            <div className="bg-white border border-[#e8e4dc] p-6 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-[2px] bg-[#E8C95A]" />
                <h2 className="text-sm font-semibold text-[#1A1A1A] tracking-wide uppercase">中文内容</h2>
              </div>

              <div className="space-y-2">
                <Label htmlFor="titleZh" className="text-xs text-[#666]">标题 *</Label>
                <Input
                  id="titleZh"
                  value={titleZh}
                  onChange={(e) => setTitleZh(e.target.value)}
                  placeholder="输入文章中文标题"
                  className="border-[#e0dcd4] focus:border-[#E8C95A]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="summaryZh" className="text-xs text-[#666]">摘要</Label>
                <Textarea
                  id="summaryZh"
                  value={summaryZh}
                  onChange={(e) => setSummaryZh(e.target.value)}
                  placeholder="文章摘要（可选，用于列表展示）"
                  className="border-[#e0dcd4] focus:border-[#E8C95A] h-20 resize-none"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="contentZh" className="text-xs text-[#666]">正文 * (支持Markdown)</Label>
                  <Tabs value={previewTab} onValueChange={(v) => setPreviewTab(v as "edit" | "preview")} className="h-auto">
                    <TabsList className="h-7 p-0.5">
                      <TabsTrigger value="edit" className="text-[10px] h-6 px-2">编辑</TabsTrigger>
                      <TabsTrigger value="preview" className="text-[10px] h-6 px-2">预览</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
                {previewTab === "edit" ? (
                  <Textarea
                    id="contentZh"
                    value={contentZh}
                    onChange={(e) => setContentZh(e.target.value)}
                    placeholder="输入文章正文内容（支持Markdown格式）..."
                    className="border-[#e0dcd4] focus:border-[#E8C95A] min-h-[400px] font-mono text-sm resize-y"
                  />
                ) : (
                  <div className="border border-[#e0dcd4] rounded-md p-4 min-h-[400px] prose prose-sm max-w-none">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {contentZh || "*暂无内容*"}
                    </ReactMarkdown>
                  </div>
                )}
              </div>
            </div>

            {/* English content */}
            <div className="bg-white border border-[#e8e4dc] p-6 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-[2px] bg-[#1A5C5C]" />
                  <h2 className="text-sm font-semibold text-[#1A1A1A] tracking-wide uppercase">English Content</h2>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 border-[#E8C95A] text-[#b89a30] hover:bg-[#E8C95A]/10"
                  onClick={handleTranslate}
                  disabled={translating || !titleZh || !contentZh}
                >
                  {translating ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Languages className="w-3.5 h-3.5" />
                  )}
                  {translating ? "翻译中..." : "AI 翻译"}
                </Button>
              </div>

              <div className="space-y-2">
                <Label htmlFor="titleEn" className="text-xs text-[#666]">Title</Label>
                <Input
                  id="titleEn"
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  placeholder="English title (auto-generated via AI translation)"
                  className="border-[#e0dcd4] focus:border-[#1A5C5C]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="summaryEn" className="text-xs text-[#666]">Summary</Label>
                <Textarea
                  id="summaryEn"
                  value={summaryEn}
                  onChange={(e) => setSummaryEn(e.target.value)}
                  placeholder="English summary"
                  className="border-[#e0dcd4] focus:border-[#1A5C5C] h-20 resize-none"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="contentEn" className="text-xs text-[#666]">Content (Markdown)</Label>
                  <Tabs value={previewLang} onValueChange={(v) => setPreviewLang(v as "zh" | "en")} className="h-auto">
                    <TabsList className="h-7 p-0.5">
                      <TabsTrigger value="zh" className="text-[10px] h-6 px-2">中文预览</TabsTrigger>
                      <TabsTrigger value="en" className="text-[10px] h-6 px-2">英文预览</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
                <Textarea
                  id="contentEn"
                  value={contentEn}
                  onChange={(e) => setContentEn(e.target.value)}
                  placeholder="English content (auto-generated via AI translation)"
                  className="border-[#e0dcd4] focus:border-[#1A5C5C] min-h-[300px] font-mono text-sm resize-y"
                />
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-[#e8e4dc]">
                <Switch
                  checked={translationReviewed}
                  onCheckedChange={setTranslationReviewed}
                />
                <Label className="text-xs text-[#666]">翻译已审核 (Translation Reviewed)</Label>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Meta info */}
            <div className="bg-white border border-[#e8e4dc] p-6 space-y-4">
              <h3 className="text-sm font-semibold text-[#1A1A1A]">文章设置</h3>

              <div className="space-y-2">
                <Label className="text-xs text-[#666]">URL Slug *</Label>
                <div className="flex gap-2">
                  <Input
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="url-friendly-slug"
                    className="border-[#e0dcd4] text-sm"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={generateSlug}
                    className="shrink-0 text-xs"
                  >
                    生成
                  </Button>
                </div>
                <p className="text-[10px] text-[#999]">/articles/{slug || "..."}</p>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[#666]">文章类型</Label>
                <Select value={type} onValueChange={(v) => setType(v as typeof type)}>
                  <SelectTrigger className="border-[#e0dcd4]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="transcript">
                      <span className="flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5" /> 播客文稿
                      </span>
                    </SelectItem>
                    <SelectItem value="article">
                      <span className="flex items-center gap-2">
                        <BookOpen className="w-3.5 h-3.5" /> 专栏文章
                      </span>
                    </SelectItem>
                    <SelectItem value="news">
                      <span className="flex items-center gap-2">
                        <Newspaper className="w-3.5 h-3.5" /> 新闻评论
                      </span>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[#666]">关联节目期号</Label>
                <Input
                  value={episodeId}
                  onChange={(e) => setEpisodeId(e.target.value)}
                  placeholder="例如: EP19"
                  className="border-[#e0dcd4] text-sm"
                />
                <p className="text-[10px] text-[#999]">关联后，节目列表中会显示"阅读文稿"按钮</p>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[#666]">标签 (逗号分隔)</Label>
                <Input
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="稳定币, 跨境支付, Web3"
                  className="border-[#e0dcd4] text-sm"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[#666]">封面图片URL</Label>
                <Input
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="https://..."
                  className="border-[#e0dcd4] text-sm"
                />
              </div>
            </div>

            {/* External links */}
            <div className="bg-white border border-[#e8e4dc] p-6 space-y-4">
              <div className="flex items-center gap-2">
                <LinkIcon className="w-4 h-4 text-[#999]" />
                <h3 className="text-sm font-semibold text-[#1A1A1A]">外部链接</h3>
              </div>
              <p className="text-[10px] text-[#999]">文章底部将展示对应平台的小图标链接</p>

              <div className="space-y-2">
                <Label className="text-xs text-[#666]">新闻/博客链接</Label>
                <Input
                  value={externalLinkNews}
                  onChange={(e) => setExternalLinkNews(e.target.value)}
                  placeholder="https://news-site.com/article"
                  className="border-[#e0dcd4] text-sm"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[#666]">Twitter/X 链接</Label>
                <Input
                  value={externalLinkTwitter}
                  onChange={(e) => setExternalLinkTwitter(e.target.value)}
                  placeholder="https://x.com/PodOur2Cents/status/..."
                  className="border-[#e0dcd4] text-sm"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[#666]">微信公众号链接</Label>
                <Input
                  value={externalLinkWechat}
                  onChange={(e) => setExternalLinkWechat(e.target.value)}
                  placeholder="https://mp.weixin.qq.com/s/..."
                  className="border-[#e0dcd4] text-sm"
                />
              </div>
            </div>

            {/* Preview card */}
            {(titleZh || titleEn) && (
              <div className="bg-white border border-[#e8e4dc] p-6">
                <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3">预览卡片</h3>
                <div className="border border-[#e8e4dc] p-4">
                  {coverImage && (
                    <img src={coverImage} alt="" className="w-full aspect-video object-cover mb-3" />
                  )}
                  <div className="text-xs text-[#E8C95A] mb-1 uppercase tracking-wider">
                    {type === "transcript" ? "播客文稿" : type === "news" ? "新闻评论" : "专栏文章"}
                  </div>
                  <h4 className="text-base font-semibold text-[#1A1A1A] mb-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    {previewLang === "zh" ? titleZh : (titleEn || titleZh)}
                  </h4>
                  <p className="text-xs text-[#666] line-clamp-2">
                    {previewLang === "zh" ? (summaryZh || contentZh?.slice(0, 100)) : (summaryEn || summaryZh || contentZh?.slice(0, 100))}
                  </p>
                  {episodeId && (
                    <div className="mt-2 text-[10px] metric-number text-[#999]">{episodeId}</div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
