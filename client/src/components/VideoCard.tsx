import { motion } from "framer-motion";
import { Play, Clock, AlertCircle, CheckCircle2, Loader2, Maximize2 } from "lucide-react";
import type { Video } from "@shared/schema";
import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface VideoCardProps {
  video: Video;
}

export function VideoCard({ video }: VideoCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Status Badge Logic
  const getStatusBadge = () => {
    switch (video.status) {
      case "pending":
        return <span className="flex items-center gap-1.5 text-xs font-medium text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded-full"><Clock className="w-3 h-3" /> Pending</span>;
      case "processing":
        return <span className="flex items-center gap-1.5 text-xs font-medium text-blue-400 bg-blue-400/10 px-2 py-1 rounded-full"><Loader2 className="w-3 h-3 animate-spin" /> Processing</span>;
      case "completed":
        return <span className="flex items-center gap-1.5 text-xs font-medium text-green-400 bg-green-400/10 px-2 py-1 rounded-full"><CheckCircle2 className="w-3 h-3" /> Ready</span>;
      case "failed":
        return <span className="flex items-center gap-1.5 text-xs font-medium text-red-400 bg-red-400/10 px-2 py-1 rounded-full"><AlertCircle className="w-3 h-3" /> Failed</span>;
      default:
        return null;
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <motion.div
          className="group relative rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-primary/50 cursor-pointer transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5)" }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Aspect Ratio Container */}
          <div className="relative aspect-video w-full bg-black/40 overflow-hidden">
            {video.url ? (
              <video
                src={video.url}
                className="w-full h-full object-cover"
                muted
                loop
                playsInline
                onMouseEnter={(e) => e.currentTarget.play()}
                onMouseLeave={(e) => {
                  e.currentTarget.pause();
                  e.currentTarget.currentTime = 0;
                }}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-white/20 gap-3 bg-gradient-to-br from-white/5 to-transparent">
                {video.status === 'processing' ? (
                  <Loader2 className="w-12 h-12 animate-spin text-primary" />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                    <span className="font-display font-bold text-lg opacity-50">VEO</span>
                  </div>
                )}
              </div>
            )}
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

            {/* Play Button Overlay */}
            {video.status === 'completed' && (
              <div className={cn(
                "absolute inset-0 flex items-center justify-center transition-all duration-300",
                isHovered ? "opacity-100 scale-100" : "opacity-0 scale-90"
              )}>
                <div className="w-12 h-12 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-lg backdrop-blur-sm">
                  <Play className="w-5 h-5 ml-1 fill-current" />
                </div>
              </div>
            )}

            {/* Duration Badge */}
            <div className="absolute top-3 right-3">
              <span className="text-xs font-mono bg-black/60 backdrop-blur-md px-2 py-1 rounded text-white/90 border border-white/10">
                {video.duration}s
              </span>
            </div>
            
            {/* Status Badge */}
            <div className="absolute top-3 left-3">
              {getStatusBadge()}
            </div>
          </div>

          <div className="p-4 space-y-2">
            <p className="text-sm text-white/90 font-medium line-clamp-2 leading-relaxed">
              {video.prompt}
            </p>
            <div className="flex items-center justify-between text-xs text-white/40 pt-2 border-t border-white/5">
              <span>{video.aspectRatio}</span>
              <span>{new Date(video.createdAt || Date.now()).toLocaleDateString()}</span>
            </div>
          </div>
        </motion.div>
      </DialogTrigger>

      {/* Detail Modal */}
      <DialogContent className="max-w-4xl bg-[#0a0a0a] border-white/10 p-0 overflow-hidden shadow-2xl shadow-black">
        <DialogTitle className="sr-only">Video Preview</DialogTitle>
        <div className="grid md:grid-cols-[1fr_300px] h-[80vh] md:h-[600px]">
          {/* Player Section */}
          <div className="relative bg-black flex items-center justify-center h-full">
            {video.url ? (
              <video
                src={video.url}
                className="max-w-full max-h-full w-auto h-auto"
                controls
                autoPlay
              />
            ) : (
              <div className="text-white/30 flex flex-col items-center gap-4">
                <Loader2 className="w-12 h-12 animate-spin" />
                <p>Processing Video...</p>
              </div>
            )}
          </div>

          {/* Details Sidebar */}
          <div className="border-l border-white/10 p-6 flex flex-col gap-6 bg-[#0a0a0a]">
            <div>
              <h3 className="text-xs font-bold text-white/40 uppercase tracking-wider mb-2">Prompt</h3>
              <p className="text-white/90 text-sm leading-relaxed">{video.prompt}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="text-xs font-bold text-white/40 uppercase tracking-wider mb-1">Duration</h3>
                <p className="text-white font-mono">{video.duration}s</p>
              </div>
              <div>
                <h3 className="text-xs font-bold text-white/40 uppercase tracking-wider mb-1">Ratio</h3>
                <p className="text-white font-mono">{video.aspectRatio}</p>
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-white/10">
              <button 
                onClick={() => window.open(video.url || '', '_blank')}
                disabled={!video.url}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Maximize2 className="w-4 h-4" />
                Open Original
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
