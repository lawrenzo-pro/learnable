import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Flashcard {
  front: string;
  back: string;
}

interface FlashcardsViewProps {
  flashcards: Flashcard[];
  onComplete: () => void;
  onProgress: (progress: number) => void;
}

export function FlashcardsView({ flashcards, onComplete, onProgress }: FlashcardsViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    onProgress((currentIndex / flashcards.length) * 100);
  }, [currentIndex, flashcards.length, onProgress]);

  if (!flashcards || flashcards.length === 0) {
    return <div className="text-center p-8 text-slate-500">No flashcards available.</div>;
  }

  const handleNext = () => {
    if (currentIndex < flashcards.length - 1) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex((c) => c + 1), 150);
    } else {
      onProgress(100);
      onComplete();
    }
  };

  const card = flashcards[currentIndex];

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto w-full pb-32">
      <div className="flex-1 px-4 py-8 flex flex-col items-center justify-center">
        
        <div className="w-full relative h-[400px] perspective-1000">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex + (isFlipped ? "-back" : "-front")}
              initial={{ rotateY: isFlipped ? -90 : 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: isFlipped ? 90 : -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsFlipped(!isFlipped)}
              className={`absolute inset-0 w-full h-full rounded-3xl shadow-sm cursor-pointer flex flex-col items-center justify-center p-8 sm:p-12 text-center border-2 sm:border-b-8 ${
                isFlipped ? "bg-[#fff9e5] border-[#ffc800]" : "bg-white border-slate-200 hover:border-slate-300"
              }`}
              style={{ backfaceVisibility: "hidden" }}
            >
              <h3 className={`text-3xl sm:text-4xl font-bold leading-tight ${isFlipped ? "text-[#b28c00]" : "text-slate-800"}`}>
                {isFlipped ? card.back : card.front}
              </h3>
              
              <p className="absolute bottom-6 text-slate-400 font-bold uppercase tracking-wider text-sm">
                Tap to flip
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Fixed Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 border-t-2 bg-white border-slate-200 z-50">
        <div className="max-w-5xl mx-auto px-4 py-6 flex justify-end">
          <button
            onClick={handleNext}
            className="w-full sm:w-auto min-w-[200px] py-4 bg-[#58cc02] text-white rounded-2xl font-bold text-xl uppercase tracking-wider border-b-4 border-[#58aa00] active:border-b-0 active:translate-y-1 transition-all"
          >
            {currentIndex < flashcards.length - 1 ? "Got it" : "Finish"}
          </button>
        </div>
      </div>
    </div>
  );
}
