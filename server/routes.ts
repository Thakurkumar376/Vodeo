import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post(api.videos.create.path, async (req, res) => {
    try {
      const input = api.videos.create.input.parse(req.body);
      const video = await storage.createVideo(input);

      // Simulate video generation
      setTimeout(async () => {
        // After 5 seconds, mark as completed with a dummy URL
        await storage.updateVideoStatus(
          video.id, 
          "completed",
          "https://assets.mixkit.co/videos/preview/mixkit-waves-in-the-water-1164-large.mp4", // Placeholder video
          "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800&q=80" // Placeholder thumbnail
        );
      }, 5000);

      res.status(201).json(video);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.videos.get.path, async (req, res) => {
    const video = await storage.getVideo(Number(req.params.id));
    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }
    res.json(video);
  });

  app.get(api.videos.list.path, async (req, res) => {
    const videos = await storage.getVideos();
    res.json(videos);
  });

  // Seed the database with initial data if empty
  seedDatabase().catch(console.error);

  return httpServer;
}

async function seedDatabase() {
  const existingVideos = await storage.getVideos();
  if (existingVideos.length === 0) {
    await storage.createVideo({
      prompt: "A cinematic shot of a futuristic city with flying cars",
      duration: 10,
      aspectRatio: "16:9"
    });
    // Immediately complete the seed video
    const videos = await storage.getVideos();
    if (videos.length > 0) {
      await storage.updateVideoStatus(
        videos[0].id,
        "completed",
        "https://assets.mixkit.co/videos/preview/mixkit-waves-in-the-water-1164-large.mp4",
        "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800&q=80"
      );
    }
  }
}

// Call seed in the main index or here if possible, but route registration is clean.
// We can auto-seed on first run if needed, but for now we'll just leave it.
