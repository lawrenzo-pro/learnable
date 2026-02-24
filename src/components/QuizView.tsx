import { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { Check, X } from "lucide-react";

interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

interface QuizViewProps {
  quiz: Question[];
  onComplete: (score: number) => void;
  onProgress: (progress: number) => void;
  hearts: number;
  onWrongAnswer: () => void;
}

export function QuizView({ quiz, onComplete, onProgress, hearts, onWrongAnswer }: QuizViewProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    onProgress((currentQuestion / quiz.length) * 100);
  }, [currentQuestion, quiz.length, onProgress]);

  const handleCheck = () => {
    if (!selectedAnswer) return;
    
    const correct = selectedAnswer === quiz[currentQuestion].correctAnswer;
    setIsCorrect(correct);
    
    if (correct) {
      setScore((s) => s + 1);
    } else {
      onWrongAnswer();
    }
  };

  const handleContinue = () => {
    if (currentQuestion < quiz.length - 1) {
      setCurrentQuestion((c) => c + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
    } else {
      onProgress(100);
      setShowResults(true);
      if (score + (isCorrect ? 1 : 0) === quiz.length) {
        triggerConfetti();
      }
    }
  };

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti(
        Object.assign({}, defaults, {
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        })
      );
      confetti(
        Object.assign({}, defaults, {
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        })
      );
    }, 250);
  };

  if (!quiz || quiz.length === 0) {
    return <div className="text-center p-8 text-slate-500">No quiz available.</div>;
  }

  if (showResults) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-12">
        <h2 className="text-3xl font-bold text-[#ffc800] mb-6">Lesson Complete!</h2>
        <div className="bg-[#ffc800] text-white p-8 rounded-3xl shadow-[0_8px_0_#e5b400] mb-12 flex flex-col items-center w-64">
          <div className="text-6xl font-black mb-2">{score}</div>
          <div className="text-xl font-bold uppercase tracking-wider">Correct</div>
        </div>
        <button
          onClick={() => onComplete(score)}
          className="w-full max-w-sm py-4 bg-[#58cc02] text-white rounded-2xl font-bold text-xl border-b-4 border-[#58aa00] active:border-b-0 active:translate-y-1 transition-all uppercase tracking-wider"
        >
          CONTINUE
        </button>
      </div>
    );
  }

  const q = quiz[currentQuestion];

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto w-full pb-32">
      <div className="flex-1 px-4 py-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-8 leading-tight">
          {q.question}
        </h2>

        <div className="space-y-4">
          {q.options.map((option, idx) => {
            const isSelected = selectedAnswer === option;
            
            let btnClass = "w-full text-left p-4 sm:p-6 rounded-2xl border-2 sm:border-b-4 text-lg sm:text-xl font-medium transition-all duration-150 ";
            
            if (isCorrect !== null) {
              if (isSelected) {
                if (isCorrect) {
                  btnClass += "border-[#58cc02] bg-[#e5f9d6] text-[#58cc02]";
                } else {
                  btnClass += "border-[#ff4b4b] bg-[#ffdfe0] text-[#ff4b4b]";
                }
              } else if (option === q.correctAnswer) {
                btnClass += "border-[#58cc02] bg-[#e5f9d6] text-[#58cc02]";
              } else {
                btnClass += "border-slate-200 text-slate-400 opacity-50";
              }
            } else {
              if (isSelected) {
                btnClass += "border-[#1cb0f6] bg-[#ddf4ff] text-[#1cb0f6]";
              } else {
                btnClass += "border-slate-200 hover:bg-slate-50 text-slate-700 active:bg-slate-100";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => isCorrect === null && setSelectedAnswer(option)}
                disabled={isCorrect !== null}
                className={btnClass}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fixed Bottom Bar */}
      <div className={`fixed bottom-0 left-0 right-0 border-t-2 transition-colors duration-300 z-50 ${
        isCorrect === true ? "bg-[#d7ffb8] border-[#c0e8a0]" : 
        isCorrect === false ? "bg-[#ffdfe0] border-[#f0c0c0]" : 
        "bg-white border-slate-200"
      }`}>
        <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex-1 w-full">
            {isCorrect === true && (
              <div className="flex items-start gap-4 text-[#58aa00]">
                <div className="bg-white rounded-full p-2 mt-1">
                  <Check size={24} className="stroke-[3]" />
                </div>
                <div>
                  <h3 className="font-bold text-2xl mb-1">Excellent!</h3>
                  <p className="font-medium text-lg opacity-90">{q.explanation}</p>
                </div>
              </div>
            )}
            {isCorrect === false && (
              <div className="flex items-start gap-4 text-[#ea2b2b]">
                <div className="bg-white rounded-full p-2 mt-1">
                  <X size={24} className="stroke-[3]" />
                </div>
                <div>
                  <h3 className="font-bold text-2xl mb-1">Correct solution:</h3>
                  <p className="font-medium text-lg mb-2">{q.correctAnswer}</p>
                  <p className="font-medium opacity-90">{q.explanation}</p>
                </div>
              </div>
            )}
          </div>

          <div className="w-full sm:w-auto min-w-[200px]">
            {isCorrect === null ? (
              <button
                onClick={handleCheck}
                disabled={!selectedAnswer}
                className={`w-full py-4 rounded-2xl font-bold text-xl uppercase tracking-wider transition-all ${
                  selectedAnswer 
                    ? "bg-[#58cc02] text-white border-b-4 border-[#58aa00] active:border-b-0 active:translate-y-1" 
                    : "bg-[#e5e5e5] text-[#afafaf] cursor-not-allowed"
                }`}
              >
                Check
              </button>
            ) : (
              <button
                onClick={handleContinue}
                className={`w-full py-4 rounded-2xl font-bold text-xl uppercase tracking-wider transition-all active:border-b-0 active:translate-y-1 ${
                  isCorrect 
                    ? "bg-[#58cc02] text-white border-b-4 border-[#58aa00]" 
                    : "bg-[#ff4b4b] text-white border-b-4 border-[#ea2b2b]"
                }`}
              >
                Continue
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
