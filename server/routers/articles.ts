import { z } from "zod";
import { router, publicProcedure, adminProcedure } from "../_core/trpc";
import { invokeLLM } from "../_core/llm";
import {
  createArticle,
  updateArticle,
  deleteArticle,
  getArticleById,
  getArticleBySlug,
  listPublishedArticles,
  listAllArticles,
  getEpisodeTranscriptMap,
} from "../articleDb";

const articleInputSchema = z.object({
  slug: z.string().min(1).max(255),
  type: z.enum(["transcript", "article", "news"]).default("article"),
  titleZh: z.string().min(1).max(500),
  contentZh: z.string().min(1),
  summaryZh: z.string().max(1000).optional().nullable(),
  titleEn: z.string().max(500).optional().nullable(),
  contentEn: z.string().optional().nullable(),
  summaryEn: z.string().max(1000).optional().nullable(),
  translationReviewed: z.boolean().default(false),
  episodeId: z.string().max(20).optional().nullable(),
  tags: z.string().optional().nullable(),
  coverImage: z.string().max(1000).optional().nullable(),
  externalLinkNews: z.string().max(1000).optional().nullable(),
  externalLinkTwitter: z.string().max(1000).optional().nullable(),
  externalLinkWechat: z.string().max(1000).optional().nullable(),
  status: z.enum(["draft", "published"]).default("draft"),
});

export const articlesRouter = router({
  /** Public: list published articles */
  list: publicProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(20),
        offset: z.number().min(0).default(0),
      }).optional()
    )
    .query(async ({ input }) => {
      const { limit = 20, offset = 0 } = input ?? {};
      return listPublishedArticles(limit, offset);
    }),

  /** Public: get article by slug */
  bySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const article = await getArticleBySlug(input.slug);
      if (!article || article.status !== "published") {
        return null;
      }
      return article;
    }),

  /** Public: get episode→transcript slug mapping */
  episodeTranscripts: publicProcedure.query(async () => {
    return getEpisodeTranscriptMap();
  }),

  /** Admin: list all articles (including drafts) */
  adminList: adminProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      }).optional()
    )
    .query(async ({ input }) => {
      const { limit = 50, offset = 0 } = input ?? {};
      return listAllArticles(limit, offset);
    }),

  /** Admin: get article by ID (including drafts) */
  adminGetById: adminProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      return getArticleById(input.id);
    }),

  /** Admin: create article */
  create: adminProcedure
    .input(articleInputSchema)
    .mutation(async ({ input }) => {
      const data = {
        ...input,
        summaryZh: input.summaryZh ?? null,
        titleEn: input.titleEn ?? null,
        contentEn: input.contentEn ?? null,
        summaryEn: input.summaryEn ?? null,
        episodeId: input.episodeId ?? null,
        tags: input.tags ?? null,
        coverImage: input.coverImage ?? null,
        externalLinkNews: input.externalLinkNews ?? null,
        externalLinkTwitter: input.externalLinkTwitter ?? null,
        externalLinkWechat: input.externalLinkWechat ?? null,
        publishedAt: input.status === "published" ? new Date() : null,
      };
      const id = await createArticle(data);
      return { id };
    }),

  /** Admin: update article */
  update: adminProcedure
    .input(
      z.object({
        id: z.number(),
        data: articleInputSchema.partial(),
      })
    )
    .mutation(async ({ input }) => {
      const updateData: Record<string, unknown> = { ...input.data };

      // If status changes to published and no publishedAt, set it now
      if (input.data.status === "published") {
        const existing = await getArticleById(input.id);
        if (existing && !existing.publishedAt) {
          updateData.publishedAt = new Date();
        }
      }

      await updateArticle(input.id, updateData);
      return { success: true };
    }),

  /** Admin: delete article */
  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await deleteArticle(input.id);
      return { success: true };
    }),

  /** Admin: AI translate Chinese content to English */
  translate: adminProcedure
    .input(
      z.object({
        titleZh: z.string(),
        contentZh: z.string(),
        summaryZh: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const systemPrompt = `You are a professional translator specializing in fintech, blockchain, cryptocurrency, and payments content. Translate the following Chinese text to English. Maintain the original meaning, tone, and technical accuracy. For the content field, preserve any Markdown formatting. Return a JSON object with fields: titleEn, contentEn, summaryEn.`;

      const userContent = JSON.stringify({
        titleZh: input.titleZh,
        contentZh: input.contentZh,
        summaryZh: input.summaryZh || "",
      });

      const result = await invokeLLM({
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userContent },
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "translation_result",
            strict: true,
            schema: {
              type: "object",
              properties: {
                titleEn: { type: "string", description: "English title" },
                contentEn: { type: "string", description: "English content in Markdown" },
                summaryEn: { type: "string", description: "English summary" },
              },
              required: ["titleEn", "contentEn", "summaryEn"],
              additionalProperties: false,
            },
          },
        },
      });

      const content = result.choices[0]?.message?.content;
      if (!content || typeof content !== "string") {
        throw new Error("Translation failed: no response from LLM");
      }

      return JSON.parse(content) as {
        titleEn: string;
        contentEn: string;
        summaryEn: string;
      };
    }),
});
