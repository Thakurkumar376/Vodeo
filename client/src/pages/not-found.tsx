import { Link } from "wouter";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background text-foreground">
      <div className="text-center space-y-6 p-8">
        <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="w-10 h-10 text-primary" />
        </div>
        
        <h1 className="text-4xl font-display font-bold">Page Not Found</h1>
        <p className="text-white/40 max-w-md mx-auto">
          The page you are looking for doesn't exist or has been moved.
        </p>

        <Link href="/" className="inline-flex items-center justify-center px-8 py-3 rounded-xl font-semibold bg-white text-black hover:bg-white/90 transition-colors">
          Return Home
        </Link>
      </div>
    </div>
  );
}
