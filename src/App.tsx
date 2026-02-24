import { useState } from "react";
import { UploadSection } from "./components/UploadSection";
import { SummaryView } from "./components/SummaryView";
import { QuizView } from "./components/QuizView";
import { FlashcardsView } from "./components/FlashcardsView";
import { PathView } from "./components/PathView";
import { LessonHeader } from "./components/LessonHeader";
import { Mascot } from "./components/Mascot";
import { generateCurriculum, CurriculumSection } from "./services/gemini";
import { motion, AnimatePresence } from "motion/react";
import { Brain, Loader2, Flame, Gem, Heart } from "lucide-react";

type ViewMode = "upload" | "loading" | "path" | "summary" | "flashcards" | "quiz" | "lesson_complete";

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>("upload");
  const [curriculum, setCurriculum] = useState<CurriculumSection[]>([]);
  const [loadingMessage, setLoadingMessage] = useState("");

  // Gamification stats
  const [xp, setXp] = useState(120);
  const [hearts, setHearts] = useState(5);
  const [streak, setStreak] = useState(3);

  // Progress
  const [completedNodes, setCompletedNodes] = useState<string[]>([]);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  
  // Current Lesson Progress (0-100)
  const [lessonProgress, setLessonProgress] = useState(0);
  
  // Completion animation type
  const [completionAnim, setCompletionAnim] = useState(0);

  const handleFileSelect = async (file: File) => {
    setViewMode("loading");
    
    try {
      setLoadingMessage("Analyzing your document and building a learning path... 🧠");
      const curriculumData = await generateCurriculum(file);
      setCurriculum(curriculumData);
      
      // Reset progress for new file
      setCompletedNodes([]);
      setLessonProgress(0);
      
      setViewMode("path");
    } catch (error) {
      console.error("Error processing file:", error);
      alert("Oops! Something went wrong while reading your file. Please try again.");
      setViewMode("upload");
    }
  };

  const resetApp = () => {
    setViewMode("upload");
    setCurriculum([]);
    setCompletedNodes([]);
  };

  const handleLessonSelect = (sectionIndex: number, lesson: "summary" | "flashcards" | "quiz") => {
    setCurrentSectionIndex(sectionIndex);
    setLessonProgress(0);
    setViewMode(lesson);
  };

  const handleCloseLesson = () => {
    setViewMode("path");
  };

  const markNodeCompleted = (lesson: string) => {
    const nodeId = `${currentSectionIndex}-${lesson}`;
    if (!completedNodes.includes(nodeId)) {
      setCompletedNodes([...completedNodes, nodeId]);
      if (lesson === "summary") setXp(x => x + 15);
      if (lesson === "flashcards") setXp(x => x + 20);
    }
  };

  const triggerCompletion = () => {
    setCompletionAnim(Math.floor(Math.random() * 3));
    setViewMode("lesson_complete");
  };

  const handleSummaryComplete = () => {
    markNodeCompleted("summary");
    triggerCompletion();
  };

  const handleFlashcardsComplete = () => {
    markNodeCompleted("flashcards");
    triggerCompletion();
  };

  const handleQuizComplete = (score: number) => {
    const nodeId = `${currentSectionIndex}-quiz`;
    if (!completedNodes.includes(nodeId)) {
      setCompletedNodes([...completedNodes, nodeId]);
      setXp(x => x + (score * 10));
    }
    triggerCompletion();
  };

  const handleWrongAnswer = () => {
    if (hearts > 0) {
      setHearts(h => h - 1);
    }
  };

  const isLessonView = viewMode === "summary" || viewMode === "flashcards" || viewMode === "quiz";
  const currentSection = curriculum[currentSectionIndex];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-[#d7ffb8] selection:text-[#58aa00] overflow-x-hidden">
      
      {!isLessonView && viewMode !== "lesson_complete" && (
        <header className="bg-white border-b-2 border-slate-200 sticky top-0 z-10">
          <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={resetApp}>
              <Brain className="text-[#58cc02]" size={32} />
              <h1 className="text-2xl font-black tracking-tight text-[#58cc02] hidden sm:block">
                LEARNABLE
              </h1>
            </div>
            
            <div className="flex items-center gap-4 sm:gap-6 font-bold text-slate-600">
              <div className="flex items-center gap-1.5 text-[#ff9600]">
                <Flame size={24} className="fill-[#ff9600]" />
                <span>{streak}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#1cb0f6]">
                <Gem size={24} className="fill-[#1cb0f6]" />
                <span>{xp}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#ff4b4b]">
                <Heart size={24} className="fill-[#ff4b4b]" />
                <span>{hearts}</span>
              </div>
            </div>
          </div>
        </header>
      )}

      {isLessonView && (
        <div className="sticky top-0 z-10 bg-white pt-4 pb-2">
          <LessonHeader 
            progress={lessonProgress} 
            hearts={hearts} 
            onClose={handleCloseLesson} 
          />
        </div>
      )}

      <main className="w-full h-full">
        <AnimatePresence mode="wait">
          {viewMode === "upload" && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="max-w-5xl mx-auto px-6 py-12"
            >
              <UploadSection onFileSelect={handleFileSelect} />
            </motion.div>
          )}

          {viewMode === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center justify-center py-32 text-center relative overflow-hidden"
            >
              {/* Scrolling background clouds for flappy effect */}
              <motion.div 
                className="absolute inset-0 opacity-10 pointer-events-none"
                animate={{ x: ["0%", "-100%"] }}
                transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                style={{
                  backgroundImage: "radial-gradient(circle, #58cc02 10%, transparent 10%)",
                  backgroundSize: "50px 50px"
                }}
              />
              
              <Mascot state="flappy" className="w-48 h-48 mb-8 z-10" />
              
              <h2 className="text-3xl font-bold text-slate-800 mb-4 z-10">Super Brain is reading... ✨</h2>
              <p className="text-xl text-slate-500 font-medium animate-pulse z-10">{loadingMessage}</p>
            </motion.div>
          )}

          {viewMode === "lesson_complete" && (
            <motion.div
              key="lesson_complete"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4"
            >
              {completionAnim === 0 && (
                <motion.div
                  initial={{ x: -500, y: 200, rotate: -45, scale: 0.5 }}
                  animate={{ x: 0, y: 0, rotate: 0, scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5, duration: 1 }}
                >
                  <Mascot state="celebrate" className="w-64 h-64 mb-8" />
                </motion.div>
              )}
              {completionAnim === 1 && (
                <motion.div
                  initial={{ y: 500, scale: 0.5 }}
                  animate={{ y: [0, -50, 0], scale: 1 }}
                  transition={{ duration: 1, times: [0, 0.5, 1], ease: "easeInOut" }}
                >
                  <Mascot state="celebrate" className="w-64 h-64 mb-8" />
                </motion.div>
              )}
              {completionAnim === 2 && (
                <motion.div
                  initial={{ scale: 0, rotate: 720 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", bounce: 0.5, duration: 1.5 }}
                >
                  <Mascot state="celebrate" className="w-64 h-64 mb-8" />
                </motion.div>
              )}

              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-4xl font-black text-[#ffc800] mb-4 drop-shadow-md"
              >
                LESSON COMPLETE!
              </motion.h2>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
                className="bg-[#ffc800] text-white px-8 py-4 rounded-3xl shadow-[0_8px_0_#e5b400] mb-12 flex items-center gap-4"
              >
                <Gem size={32} className="fill-white" />
                <span className="text-3xl font-bold">+XP Earned!</span>
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                onClick={() => setViewMode("path")}
                className="w-full max-w-sm py-4 bg-[#58cc02] text-white rounded-2xl font-bold text-xl uppercase tracking-wider border-b-4 border-[#58aa00] active:border-b-0 active:translate-y-1 transition-all"
              >
                CONTINUE
              </motion.button>
            </motion.div>
          )}

          {viewMode === "path" && (
            <motion.div
              key="path"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="max-w-5xl mx-auto px-6"
            >
              <div className="py-8 text-center">
                <h2 className="text-2xl font-bold text-slate-800">Your Learning Path</h2>
                <p className="text-slate-500 font-medium mt-2">Complete lessons to earn XP!</p>
              </div>
              <PathView 
                curriculum={curriculum}
                completedNodes={completedNodes}
                onSelectLesson={handleLessonSelect}
              />
            </motion.div>
          )}

          {viewMode === "summary" && currentSection && (
            <motion.div
              key="summary"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <SummaryView 
                summary={currentSection.summary} 
                onComplete={handleSummaryComplete}
                onProgress={setLessonProgress}
              />
            </motion.div>
          )}

          {viewMode === "flashcards" && currentSection && (
            <motion.div
              key="flashcards"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <FlashcardsView 
                flashcards={currentSection.flashcards} 
                onComplete={handleFlashcardsComplete}
                onProgress={setLessonProgress}
              />
            </motion.div>
          )}

          {viewMode === "quiz" && currentSection && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <QuizView 
                quiz={currentSection.quiz} 
                onComplete={handleQuizComplete}
                onProgress={setLessonProgress}
                hearts={hearts}
                onWrongAnswer={handleWrongAnswer}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
