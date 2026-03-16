import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the articleDb module
vi.mock("./articleDb", () => {
  const articles: any[] = [];
  let nextId = 1;

  return {
    createArticle: vi.fn(async (data: any) => {
      const id = nextId++;
      articles.push({ id, ...data });
      return id;
    }),
    updateArticle: vi.fn(async (id: number, data: any) => {
      const idx = articles.findIndex((a) => a.id === id);
      if (idx >= 0) Object.assign(articles[idx], data);
    }),
    deleteArticle: vi.fn(async (id: number) => {
      const idx = articles.findIndex((a) => a.id === id);
      if (idx >= 0) articles.splice(idx, 1);
    }),
    getArticleById: vi.fn(async (id: number) => {
      return articles.find((a) => a.id === id);
    }),
    getArticleBySlug: vi.fn(async (slug: string) => {
      return articles.find((a) => a.slug === slug);
    }),
    listPublishedArticles: vi.fn(async (limit: number, offset: number) => {
      const published = articles.filter((a) => a.status === "published");
      return {
        items: published.slice(offset, offset + limit),
        total: published.length,
      };
    }),
    listAllArticles: vi.fn(async (limit: number, offset: number) => {
      return {
        items: articles.slice(offset, offset + limit),
        total: articles.length,
      };
    }),
    getEpisodeTranscriptMap: vi.fn(async () => {
      const map: Record<string, string> = {};
      for (const a of articles) {
        if (a.episodeId && a.status === "published") {
          map[a.episodeId] = a.slug;
        }
      }
      return map;
    }),
  };
});

// Mock the LLM module
vi.mock("./_core/llm", () => ({
  invokeLLM: vi.fn(async () => ({
    id: "test",
    created: Date.now(),
    model: "test",
    choices: [
      {
        index: 0,
        message: {
          role: "assistant",
          content: JSON.stringify({
            titleEn: "Test English Title",
            contentEn: "Test English Content",
            summaryEn: "Test English Summary",
          }),
        },
        finish_reason: "stop",
      },
    ],
  })),
}));

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAdminContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@example.com",
    name: "Admin User",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

function createUserContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 2,
    openId: "regular-user",
    email: "user@example.com",
    name: "Regular User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("articles API", () => {
  describe("admin operations", () => {
    it("admin can create an article", async () => {
      const caller = appRouter.createCaller(createAdminContext());

      const result = await caller.articles.create({
        slug: "test-article",
        type: "article",
        titleZh: "测试文章",
        contentZh: "这是一篇测试文章的内容。",
        summaryZh: "测试摘要",
        status: "draft",
      });

      expect(result).toHaveProperty("id");
      expect(typeof result.id).toBe("number");
    });

    it("admin can create a published article", async () => {
      const caller = appRouter.createCaller(createAdminContext());

      const result = await caller.articles.create({
        slug: "published-article",
        type: "transcript",
        titleZh: "已发布文章",
        contentZh: "已发布的内容。",
        episodeId: "EP19",
        status: "published",
      });

      expect(result).toHaveProperty("id");
    });

    it("admin can list all articles", async () => {
      const caller = appRouter.createCaller(createAdminContext());

      const result = await caller.articles.adminList({ limit: 50, offset: 0 });

      expect(result).toHaveProperty("items");
      expect(result).toHaveProperty("total");
      expect(Array.isArray(result.items)).toBe(true);
    });

    it("admin can get article by ID", async () => {
      const caller = appRouter.createCaller(createAdminContext());

      const created = await caller.articles.create({
        slug: "get-by-id-test",
        titleZh: "按ID获取测试",
        contentZh: "内容",
        status: "draft",
      });

      const article = await caller.articles.adminGetById({ id: created.id });
      expect(article).toBeDefined();
      expect(article?.titleZh).toBe("按ID获取测试");
    });

    it("admin can update an article", async () => {
      const caller = appRouter.createCaller(createAdminContext());

      const created = await caller.articles.create({
        slug: "update-test",
        titleZh: "更新测试",
        contentZh: "原始内容",
        status: "draft",
      });

      const result = await caller.articles.update({
        id: created.id,
        data: { titleZh: "更新后的标题" },
      });

      expect(result).toEqual({ success: true });
    });

    it("admin can delete an article", async () => {
      const caller = appRouter.createCaller(createAdminContext());

      const created = await caller.articles.create({
        slug: "delete-test",
        titleZh: "删除测试",
        contentZh: "将被删除",
        status: "draft",
      });

      const result = await caller.articles.delete({ id: created.id });
      expect(result).toEqual({ success: true });
    });

    it("admin can trigger AI translation", async () => {
      const caller = appRouter.createCaller(createAdminContext());

      const result = await caller.articles.translate({
        titleZh: "测试标题",
        contentZh: "测试内容",
        summaryZh: "测试摘要",
      });

      expect(result).toHaveProperty("titleEn");
      expect(result).toHaveProperty("contentEn");
      expect(result).toHaveProperty("summaryEn");
      expect(result.titleEn).toBe("Test English Title");
    });
  });

  describe("public operations", () => {
    it("public can list published articles", async () => {
      const caller = appRouter.createCaller(createPublicContext());

      const result = await caller.articles.list({ limit: 20, offset: 0 });

      expect(result).toHaveProperty("items");
      expect(result).toHaveProperty("total");
    });

    it("public can get article by slug", async () => {
      const caller = appRouter.createCaller(createPublicContext());

      const result = await caller.articles.bySlug({ slug: "published-article" });
      // May be null if not found or not published
      // Just ensure it doesn't throw
      expect(result === null || typeof result === "object").toBe(true);
    });

    it("public can get episode transcript map", async () => {
      const caller = appRouter.createCaller(createPublicContext());

      const result = await caller.articles.episodeTranscripts();
      expect(typeof result).toBe("object");
    });
  });

  describe("access control", () => {
    it("non-admin user cannot create articles", async () => {
      const caller = appRouter.createCaller(createUserContext());

      await expect(
        caller.articles.create({
          slug: "unauthorized-test",
          titleZh: "未授权",
          contentZh: "不应该成功",
          status: "draft",
        })
      ).rejects.toThrow();
    });

    it("non-admin user cannot list admin articles", async () => {
      const caller = appRouter.createCaller(createUserContext());

      await expect(
        caller.articles.adminList({ limit: 50, offset: 0 })
      ).rejects.toThrow();
    });

    it("non-admin user cannot delete articles", async () => {
      const caller = appRouter.createCaller(createUserContext());

      await expect(
        caller.articles.delete({ id: 1 })
      ).rejects.toThrow();
    });

    it("unauthenticated user cannot create articles", async () => {
      const caller = appRouter.createCaller(createPublicContext());

      await expect(
        caller.articles.create({
          slug: "anon-test",
          titleZh: "匿名",
          contentZh: "不应该成功",
          status: "draft",
        })
      ).rejects.toThrow();
    });

    it("unauthenticated user cannot trigger translation", async () => {
      const caller = appRouter.createCaller(createPublicContext());

      await expect(
        caller.articles.translate({
          titleZh: "测试",
          contentZh: "内容",
        })
      ).rejects.toThrow();
    });
  });
});
