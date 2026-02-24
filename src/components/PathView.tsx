import { motion } from "motion/react";
import { BookOpen, Brain, Gamepad2, Check, Star, Lock } from "lucide-react";

interface PathViewProps {
  curriculum: any[];
  completedNodes: string[];
  onSelectLesson: (sectionIndex: number, lesson: "summary" | "flashcards" | "quiz") => void;
}

export function PathView({ curriculum, completedNodes, onSelectLesson }: PathViewProps) {
  
  const PathNode = ({ 
    icon: Icon, 
    status, 
    onClick, 
    theme,
    offset
  }: { 
    icon: any, 
    status: "locked" | "current" | "completed", 
    onClick: () => void,
    theme: "green" | "blue" | "purple" | "yellow",
    offset: string
  }) => {
    
    const isLocked = status === "locked";
    const isCompleted = status === "completed";
    const isCurrent = status === "current";

    const themes = {
      green: { bg: "bg-[#58cc02]", border: "border-[#58aa00]", shadow: "shadow-[0_8px_0_#58aa00]" },
      blue: { bg: "bg-[#1cb0f6]", border: "border-[#1899d6]", shadow: "shadow-[0_8px_0_#1899d6]" },
      purple: { bg: "bg-[#ce82ff]", border: "border-[#a568cc]", shadow: "shadow-[0_8px_0_#a568cc]" },
      yellow: { bg: "bg-[#ffc800]", border: "border-[#e5b400]", shadow: "shadow-[0_8px_0_#e5b400]" },
      locked: { bg: "bg-[#e5e5e5]", border: "border-[#cecece]", shadow: "shadow-[0_8px_0_#cecece]", text: "text-[#afafaf]" }
    };

    const currentTheme = isLocked ? themes.locked : (isCompleted ? themes.yellow : themes[theme]);
    const textColor = isLocked ? themes.locked.text : "text-white";

    return (
      <div className={`relative flex flex-col items-center ${offset} my-4`}>
        {isCurrent && (
          <motion.div 
            animate={{ y: [0, -8, 0] }} 
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="absolute -top-14 bg-white px-4 py-2 rounded-xl font-bold text-slate-700 border-2 border-slate-200 shadow-sm z-20 tracking-wide"
          >
            START
            <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b-2 border-r-2 border-slate-200 rotate-45"></div>
          </motion.div>
        )}
        
        <button
          onClick={isLocked ? undefined : onClick}
          disabled={isLocked}
          className={`relative w-24 h-24 rounded-full flex items-center justify-center border-4 ${currentTheme.bg} ${currentTheme.border} ${textColor} ${currentTheme.shadow} ${!isLocked ? 'active:translate-y-2 active:shadow-none mb-2' : ''} transition-all duration-150 z-10`}
        >
          {isCompleted ? <Check size={40} className="stroke-[3]" /> : isLocked ? <Lock size={32} className="stroke-[2.5]" /> : <Icon size={40} className="stroke-[2.5]" />}
        </button>
      </div>
    );
  };

  const pathSteps: any[] = [];
  curriculum.forEach((section, sIdx) => {
    pathSteps.push({ id: `${sIdx}-summary`, type: "summary", sectionIndex: sIdx, title: section.title });
    pathSteps.push({ id: `${sIdx}-flashcards`, type: "flashcards", sectionIndex: sIdx });
    pathSteps.push({ id: `${sIdx}-quiz`, type: "quiz", sectionIndex: sIdx });
  });

  let foundCurrent = false;

  return (
    <div className="max-w-md mx-auto py-8 flex flex-col items-center relative">
      <div className="absolute top-12 bottom-12 left-1/2 -translate-x-1/2 w-6 bg-[#e5e5e5] rounded-full z-0"></div>

      {pathSteps.map((step, index) => {
        const isCompleted = completedNodes.includes(step.id);
        let status: "completed" | "current" | "locked" = "locked";
        
        if (isCompleted) {
          status = "completed";
        } else if (!foundCurrent) {
          status = "current";
          foundCurrent = true;
        }

        const icons = {
          summary: BookOpen,
          flashcards: Brain,
          quiz: Gamepad2
        };

        const themes = {
          summary: "green",
          flashcards: "blue",
          quiz: "purple"
        };

        const offsets = [
          "translate-x-0",
          "-translate-x-8",
          "-translate-x-12",
          "-translate-x-8",
          "translate-x-0",
          "translate-x-8",
          "translate-x-12",
          "translate-x-8"
        ];

        return (
          <div key={step.id} className="w-full flex flex-col items-center relative">
            {step.type === "summary" && (
              <div className="bg-white px-6 py-3 rounded-2xl border-2 border-slate-200 shadow-sm z-10 mb-6 mt-4 max-w-[80%] text-center">
                <h3 className="font-bold text-slate-700 text-lg">Section {step.sectionIndex + 1}</h3>
                <p className="text-slate-500 font-medium text-sm">{step.title}</p>
              </div>
            )}
            <PathNode
              icon={icons[step.type as keyof typeof icons]}
              status={status}
              onClick={() => onSelectLesson(step.sectionIndex, step.type as any)}
              theme={themes[step.type as keyof typeof themes] as any}
              offset={offsets[index % offsets.length]}
            />
          </div>
        );
      })}

      <PathNode 
        icon={Star} 
        status={completedNodes.length === pathSteps.length ? "completed" : (!foundCurrent ? "current" : "locked")} 
        onClick={() => {}}
        theme="yellow"
        offset="translate-x-0"
      />
    </div>
  );
}
