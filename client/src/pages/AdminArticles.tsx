import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Plus,
  Pencil,
  Trash2,
  ArrowLeft,
  FileText,
  BookOpen,
  Newspaper,
  Globe,
  Check,
  X,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { toast } from "sonner";

const TYPE_LABELS: Record<string, { zh: string; en: string; icon: React.ReactNode }> = {
  transcript: { zh: "播客文稿", en: "Transcript", icon: <FileText className="w-3.5 h-3.5" /> },
  article: { zh: "专栏文章", en: "Article", icon: <BookOpen className="w-3.5 h-3.5" /> },
  news: { zh: "新闻评论", en: "News", icon: <Newspaper className="w-3.5 h-3.5" /> },
};

export default function AdminArticles() {
  const { user, loading: authLoading } = useAuth({ redirectOnUnauthenticated: true });
  const [, navigate] = useLocation();

  const { data, isLoading, refetch } = trpc.articles.adminList.useQuery(
    { limit: 50, offset: 0 },
    { enabled: !!user && user.role === "admin" }
  );

  const deleteMutation = trpc.articles.delete.useMutation({
    onSuccess: () => {
      toast.success("文章已删除");
      refetch();
    },
    onError: (err) => {
      toast.error(`删除失败: ${err.message}`);
    },
  });

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-[#FDFCF8] flex items-center justify-center">
        <div className="animate-pulse text-[#999]">加载中...</div>
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-[#FDFCF8] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-[#1A1A1A] mb-2">无权限访问</h2>
          <p className="text-[#666] mb-4">此页面仅管理员可访问</p>
          <Link href="/">
            <Button variant="outline">返回首页</Button>
          </Link>
        </div>
      </div>
    );
  }

  const articles = data?.items ?? [];

  return (
    <div className="min-h-screen bg-[#FDFCF8]">
      {/* Header */}
      <div className="border-b border-[#e8e4dc] bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <button className="flex items-center gap-1.5 text-sm text-[#666] hover:text-[#1A1A1A] transition-colors">
                <ArrowLeft className="w-4 h-4" />
                返回首页
              </button>
            </Link>
            <div className="w-px h-6 bg-[#e8e4dc]" />
            <h1 className="text-lg font-semibold text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              文章管理 CMS
            </h1>
          </div>
          <Link href="/admin/articles/new">
            <Button className="bg-[#1A1A1A] text-white hover:bg-[#333] gap-2">
              <Plus className="w-4 h-4" />
              新建文章
            </Button>
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-[#e8e4dc] p-4">
            <div className="text-2xl font-semibold text-[#1A1A1A] metric-number">{articles.length}</div>
            <div className="text-xs text-[#888] mt-1">全部文章</div>
          </div>
          <div className="bg-white border border-[#e8e4dc] p-4">
            <div className="text-2xl font-semibold text-[#1A5C5C] metric-number">
              {articles.filter((a) => a.status === "published").length}
            </div>
            <div className="text-xs text-[#888] mt-1">已发布</div>
          </div>
          <div className="bg-white border border-[#e8e4dc] p-4">
            <div className="text-2xl font-semibold text-[#E8C95A] metric-number">
              {articles.filter((a) => a.status === "draft").length}
            </div>
            <div className="text-xs text-[#888] mt-1">草稿</div>
          </div>
          <div className="bg-white border border-[#e8e4dc] p-4">
            <div className="text-2xl font-semibold text-[#1A1A1A] metric-number">
              {articles.filter((a) => a.titleEn).length}
            </div>
            <div className="text-xs text-[#888] mt-1">已翻译</div>
          </div>
        </div>

        {/* Table */}
        {articles.length === 0 ? (
          <div className="bg-white border border-[#e8e4dc] p-16 text-center">
            <FileText className="w-12 h-12 text-[#ccc] mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">暂无文章</h3>
            <p className="text-sm text-[#666] mb-6">点击上方"新建文章"开始创建您的第一篇文章</p>
            <Link href="/admin/articles/new">
              <Button className="bg-[#1A1A1A] text-white hover:bg-[#333] gap-2">
                <Plus className="w-4 h-4" />
                新建文章
              </Button>
            </Link>
          </div>
        ) : (
          <div className="bg-white border border-[#e8e4dc] overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-[#FAFAF6]">
                  <TableHead className="text-[10px] tracking-[0.2em] text-[#999] uppercase font-medium">标题</TableHead>
                  <TableHead className="text-[10px] tracking-[0.2em] text-[#999] uppercase font-medium w-24">类型</TableHead>
                  <TableHead className="text-[10px] tracking-[0.2em] text-[#999] uppercase font-medium w-24">状态</TableHead>
                  <TableHead className="text-[10px] tracking-[0.2em] text-[#999] uppercase font-medium w-24">英文</TableHead>
                  <TableHead className="text-[10px] tracking-[0.2em] text-[#999] uppercase font-medium w-32">关联节目</TableHead>
                  <TableHead className="text-[10px] tracking-[0.2em] text-[#999] uppercase font-medium w-36">更新时间</TableHead>
                  <TableHead className="text-[10px] tracking-[0.2em] text-[#999] uppercase font-medium w-24 text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {articles.map((article) => {
                  const typeInfo = TYPE_LABELS[article.type] || TYPE_LABELS.article;
                  return (
                    <TableRow key={article.id} className="hover:bg-[#faf8f3]">
                      <TableCell>
                        <div className="max-w-md">
                          <div className="text-sm font-medium text-[#1A1A1A] truncate">
                            {article.titleZh}
                          </div>
                          {article.titleEn && (
                            <div className="text-xs text-[#999] truncate mt-0.5">
                              {article.titleEn}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="gap-1 text-[10px] font-normal">
                          {typeInfo.icon}
                          {typeInfo.zh}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {article.status === "published" ? (
                          <Badge className="bg-[#1A5C5C]/10 text-[#1A5C5C] border-[#1A5C5C]/20 text-[10px] font-normal">
                            已发布
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="text-[#E8C95A] border-[#E8C95A]/30 text-[10px] font-normal">
                            草稿
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {article.titleEn ? (
                          <div className="flex items-center gap-1">
                            <Globe className="w-3.5 h-3.5 text-[#1A5C5C]" />
                            {article.translationReviewed ? (
                              <Check className="w-3.5 h-3.5 text-green-500" />
                            ) : (
                              <span className="text-[10px] text-[#E8C95A]">待审</span>
                            )}
                          </div>
                        ) : (
                          <X className="w-3.5 h-3.5 text-[#ccc]" />
                        )}
                      </TableCell>
                      <TableCell>
                        {article.episodeId ? (
                          <span className="text-xs metric-number text-[#666]">{article.episodeId}</span>
                        ) : (
                          <span className="text-xs text-[#ccc]">—</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <span className="text-xs text-[#888]">
                          {new Date(article.updatedAt).toLocaleDateString("zh-CN")}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => navigate(`/admin/articles/${article.id}`)}
                          >
                            <Pencil className="w-3.5 h-3.5 text-[#666]" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <Trash2 className="w-3.5 h-3.5 text-red-400" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>确认删除</AlertDialogTitle>
                                <AlertDialogDescription>
                                  确定要删除文章「{article.titleZh}」吗？此操作不可撤销。
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>取消</AlertDialogCancel>
                                <AlertDialogAction
                                  className="bg-red-500 hover:bg-red-600"
                                  onClick={() => deleteMutation.mutate({ id: article.id })}
                                >
                                  删除
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
}
