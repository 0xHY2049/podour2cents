import { eq, desc, and, sql } from "drizzle-orm";
import { articles, type InsertArticle, type Article } from "../drizzle/schema";
import { getDb } from "./db";

/** Create a new article */
export async function createArticle(data: InsertArticle): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(articles).values(data);
  return result[0].insertId;
}

/** Update an existing article by ID */
export async function updateArticle(
  id: number,
  data: Partial<Omit<InsertArticle, "id">>
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(articles).set(data).where(eq(articles.id, id));
}

/** Delete an article by ID */
export async function deleteArticle(id: number): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(articles).where(eq(articles.id, id));
}

/** Get a single article by ID */
export async function getArticleById(id: number): Promise<Article | undefined> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(articles)
    .where(eq(articles.id, id))
    .limit(1);
  return result[0];
}

/** Get a single article by slug */
export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(articles)
    .where(eq(articles.slug, slug))
    .limit(1);
  return result[0];
}

/** Get article by episode ID (for linking transcripts to episodes) */
export async function getArticleByEpisodeId(episodeId: string): Promise<Article | undefined> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(articles)
    .where(
      and(
        eq(articles.episodeId, episodeId),
        eq(articles.status, "published")
      )
    )
    .limit(1);
  return result[0];
}

/** List published articles for public display */
export async function listPublishedArticles(
  limit = 20,
  offset = 0
): Promise<{ items: Article[]; total: number }> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const items = await db
    .select()
    .from(articles)
    .where(eq(articles.status, "published"))
    .orderBy(desc(articles.publishedAt))
    .limit(limit)
    .offset(offset);

  const countResult = await db
    .select({ count: sql<number>`count(*)` })
    .from(articles)
    .where(eq(articles.status, "published"));

  return { items, total: countResult[0]?.count ?? 0 };
}

/** List all articles for admin (including drafts) */
export async function listAllArticles(
  limit = 50,
  offset = 0
): Promise<{ items: Article[]; total: number }> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const items = await db
    .select()
    .from(articles)
    .orderBy(desc(articles.updatedAt))
    .limit(limit)
    .offset(offset);

  const countResult = await db
    .select({ count: sql<number>`count(*)` })
    .from(articles);

  return { items, total: countResult[0]?.count ?? 0 };
}

/** Get all episode IDs that have published transcripts */
export async function getEpisodeTranscriptMap(): Promise<Record<string, string>> {
  const db = await getDb();
  if (!db) return {};

  const result = await db
    .select({ episodeId: articles.episodeId, slug: articles.slug })
    .from(articles)
    .where(
      and(
        eq(articles.status, "published"),
        sql`${articles.episodeId} IS NOT NULL`
      )
    );

  const map: Record<string, string> = {};
  for (const row of result) {
    if (row.episodeId) {
      map[row.episodeId] = row.slug;
    }
  }
  return map;
}
