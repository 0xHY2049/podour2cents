import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Articles table for CMS — supports bilingual content (Chinese primary, English via AI translation).
 * Each article can be a podcast transcript, opinion piece, or news commentary.
 */
export const articles = mysqlTable("articles", {
  id: int("id").autoincrement().primaryKey(),

  /** URL-friendly slug for routing, e.g. "ep19-stablecoin-regulation" */
  slug: varchar("slug", { length: 255 }).notNull().unique(),

  /** Article type: transcript (播客文稿), article (专栏文章), news (新闻评论) */
  type: mysqlEnum("type", ["transcript", "article", "news"]).default("article").notNull(),

  /** Chinese content (primary) */
  titleZh: varchar("titleZh", { length: 500 }).notNull(),
  contentZh: text("contentZh").notNull(),
  summaryZh: varchar("summaryZh", { length: 1000 }),

  /** English content (via AI translation or manual) */
  titleEn: varchar("titleEn", { length: 500 }),
  contentEn: text("contentEn"),
  summaryEn: varchar("summaryEn", { length: 1000 }),

  /** Whether English translation has been reviewed/approved */
  translationReviewed: boolean("translationReviewed").default(false).notNull(),

  /** Associated episode number, e.g. "EP19" — links transcript to episode list */
  episodeId: varchar("episodeId", { length: 20 }),

  /** Tags for categorization, stored as JSON array string */
  tags: text("tags"),

  /** Cover image URL */
  coverImage: varchar("coverImage", { length: 1000 }),

  /** Three optional external link fields */
  externalLinkNews: varchar("externalLinkNews", { length: 1000 }),
  externalLinkTwitter: varchar("externalLinkTwitter", { length: 1000 }),
  externalLinkWechat: varchar("externalLinkWechat", { length: 1000 }),

  /** Publication status */
  status: mysqlEnum("status", ["draft", "published"]).default("draft").notNull(),

  /** Author info */
  authorId: int("authorId"),

  /** Timestamps */
  publishedAt: timestamp("publishedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Article = typeof articles.$inferSelect;
export type InsertArticle = typeof articles.$inferInsert;