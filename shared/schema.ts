import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const videos = pgTable("videos", {
  id: serial("id").primaryKey(),
  prompt: text("prompt").notNull(),
  duration: integer("duration").notNull(), // User wants to decide time length
  aspectRatio: text("aspect_ratio").notNull(),
  status: text("status").notNull().default("pending"), // pending, processing, completed, failed
  url: text("url"),
  thumbnailUrl: text("thumbnail_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertVideoSchema = createInsertSchema(videos).pick({
  prompt: true,
  duration: true,
  aspectRatio: true,
});

export type Video = typeof videos.$inferSelect;
export type InsertVideo = z.infer<typeof insertVideoSchema>;
export type CreateVideoRequest = InsertVideo;
