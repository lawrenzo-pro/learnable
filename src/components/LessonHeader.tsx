import { X, Heart } from "lucide-react";

interface LessonHeaderProps {
  progress: number;
  hearts: number;
  onClose: () => void;
}

export function LessonHeader({ progress, hearts, onClose }: LessonHeaderProps) {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 h-16 flex items-center gap-4">
      <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
        <X size={28} className="stroke-[2.5]" />
      </button>
      
      <div className="flex-1 h-4 bg-slate-200 rounded-full overflow-hidden">
        <div 
          className="h-full bg-[#58cc02] rounded-full transition-all duration-500 ease-out relative"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute top-1 left-2 right-2 h-1 bg-white/30 rounded-full"></div>
        </div>
      </div>
      
      <div className="flex items-center gap-1.5 text-[#ff4b4b] font-bold text-lg">
        <Heart size={28} className="fill-[#ff4b4b]" />
        <span>{hearts}</span>
      </div>
    </div>
  );
}
