import { useState } from "react";
import { useVideos, useCreateVideo } from "@/hooks/use-videos";
import { VideoCard } from "@/components/VideoCard";
import { Sparkles, History, Zap, Settings2, Plus, ArrowRight, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const ASPECT_RATIOS = ["16:9", "9:16", "1:1", "4:3", "21:9"];

export default function Home() {
  const { data: videos, isLoading } = useVideos();
  const createVideo = useCreateVideo();
  const { toast } = useToast();

  const [prompt, setPrompt] = useState("");
  const [duration, setDuration] = useState<number>(6); // Default 6s
  const [aspectRatio, setAspectRatio] = useState("16:9");
  const [activeTab, setActiveTab] = useState<'create' | 'gallery'>('create');

  const handleSubmit = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Prompt required",
        description: "Please describe what you want to generate.",
        variant: "destructive",
      });
      return;
    }

    try {
      await createVideo.mutateAsync({
        prompt,
        duration,
        aspectRatio,
      });
      
      toast({
        title: "Generation started",
        description: "Your video is being created in the background.",
      });
      
      // Reset form and switch to gallery view to see progress
      setPrompt("");
      setActiveTab('gallery');
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to start generation",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      {/* Navigation / Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center shadow-lg shadow-primary/20">
              <Zap className="w-4 h-4 text-white fill-current" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">VeoClone</span>
          </div>

          <nav className="flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/5">
            <button
              onClick={() => setActiveTab('create')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeTab === 'create' 
                  ? 'bg-white text-black shadow-sm' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              Generate
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeTab === 'gallery' 
                  ? 'bg-white text-black shadow-sm' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              Library
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 border border-white/10" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-24 pb-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'create' ? (
            <motion.div
              key="create"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto"
            >
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 pb-2">
                  Dream it. Stream it.
                </h1>
                <p className="text-lg text-white/40 max-w-2xl mx-auto">
                  Transform your text prompts into cinematic high-definition videos instantly. 
                  No time limits. Full creative control.
                </p>
              </div>

              {/* Generation Interface */}
              <div className="bg-[#0f0f11] rounded-3xl p-1 border border-white/10 shadow-2xl shadow-black/50">
                <div className="relative">
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe your video in detail... A cyberpunk city in rain, neon lights reflecting on wet pavement, cinematic lighting, 8k resolution"
                    className="w-full min-h-[200px] bg-[#1a1a1c] text-lg p-6 rounded-[20px] resize-none focus:outline-none focus:ring-1 focus:ring-white/20 placeholder:text-white/20 transition-all"
                  />
                  
                  {/* Floating Action Bar inside Textarea */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-col md:flex-row items-center justify-between gap-4 p-2">
                    
                    {/* Controls */}
                    <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                      <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-2 rounded-lg border border-white/5">
                        <Settings2 className="w-4 h-4 text-white/50" />
                        <select 
                          value={aspectRatio}
                          onChange={(e) => setAspectRatio(e.target.value)}
                          className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer hover:text-primary transition-colors appearance-none"
                        >
                          {ASPECT_RATIOS.map(ratio => (
                            <option key={ratio} value={ratio}>{ratio}</option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-2 rounded-lg border border-white/5">
                        <Clock className="w-4 h-4 text-white/50" />
                        <input
                          type="number"
                          value={duration}
                          onChange={(e) => setDuration(Math.max(1, parseInt(e.target.value) || 0))}
                          className="w-12 bg-transparent text-sm font-medium focus:outline-none text-center"
                          min="1"
                        />
                        <span className="text-xs text-white/30">sec</span>
                      </div>
                    </div>

                    {/* Generate Button */}
                    <button
                      onClick={handleSubmit}
                      disabled={createVideo.isPending || !prompt.trim()}
                      className="w-full md:w-auto px-8 py-3 rounded-xl font-semibold bg-white text-black hover:bg-primary hover:text-white disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-black transition-all duration-300 shadow-lg shadow-white/5 flex items-center justify-center gap-2"
                    >
                      {createVideo.isPending ? (
                        <>
                          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          Creating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          Generate Video
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Inspiration Pills */}
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {["Cinematic Drone Shot", "Anime Style", "Macro Nature", "Cyberpunk City", "Abstract Fluid"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setPrompt((prev) => prev ? `${prev}, ${tag}` : tag)}
                    className="px-4 py-2 rounded-full text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all text-white/60 hover:text-white"
                  >
                    + {tag}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="gallery"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-display font-bold flex items-center gap-2">
                  <History className="w-5 h-5 text-primary" />
                  Your Library
                </h2>
                <div className="text-sm text-white/40">
                  {videos?.length || 0} generations
                </div>
              </div>

              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="aspect-video rounded-xl bg-white/5 animate-pulse" />
                  ))}
                </div>
              ) : videos?.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-32 text-white/30 border border-dashed border-white/10 rounded-3xl">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <p className="text-lg font-medium mb-2">No videos yet</p>
                  <button 
                    onClick={() => setActiveTab('create')}
                    className="text-sm text-primary hover:underline flex items-center gap-1"
                  >
                    Start generating <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {videos?.map((video) => (
                    <VideoCard key={video.id} video={video} />
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
