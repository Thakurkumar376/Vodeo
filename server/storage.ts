import { db } from "./db";
import { videos, type CreateVideoRequest, type Video } from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  createVideo(video: CreateVideoRequest): Promise<Video>;
  getVideo(id: number): Promise<Video | undefined>;
  getVideos(): Promise<Video[]>;
  updateVideoStatus(id: number, status: string, url?: string, thumbnailUrl?: string): Promise<Video>;
}

export class DatabaseStorage implements IStorage {
  async createVideo(insertVideo: CreateVideoRequest): Promise<Video> {
    const [video] = await db
      .insert(videos)
      .values({ ...insertVideo, status: "pending" })
      .returning();
    return video;
  }

  async getVideo(id: number): Promise<Video | undefined> {
    const [video] = await db.select().from(videos).where(eq(videos.id, id));
    return video;
  }

  async getVideos(): Promise<Video[]> {
    return await db.select().from(videos).orderBy(desc(videos.createdAt));
  }

  async updateVideoStatus(id: number, status: string, url?: string, thumbnailUrl?: string): Promise<Video> {
    const [updated] = await db
      .update(videos)
      .set({ 
        status, 
        url, 
        thumbnailUrl 
      })
      .where(eq(videos.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
