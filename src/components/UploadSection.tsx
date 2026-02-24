import { UploadCloud } from "lucide-react";
import { useState, useRef } from "react";
import { motion } from "motion/react";

interface UploadSectionProps {
  onFileSelect: (file: File) => void;
}

export function UploadSection({ onFileSelect }: UploadSectionProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type === "application/pdf") {
        onFileSelect(file);
      } else {
        alert("Please upload a PDF file.");
      }
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file.type === "application/pdf") {
        onFileSelect(file);
      } else {
        alert("Please upload a PDF file.");
      }
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-4">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Let's learn something new! 🚀</h2>
        <p className="text-lg text-slate-500 font-medium">Upload your study material and we'll make it easy to understand.</p>
      </div>

      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`border-4 border-dashed rounded-[2rem] p-12 text-center cursor-pointer transition-colors duration-300 ${
          isDragging ? "border-[#58cc02] bg-[#f2ffeb]" : "border-slate-300 bg-white hover:border-[#58cc02] hover:bg-slate-50"
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          type="file"
          accept="application/pdf"
          className="hidden"
          ref={fileInputRef}
          onChange={handleFileInput}
        />
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="p-6 bg-[#1cb0f6] text-white rounded-full shadow-[0_6px_0_#1899d6] mb-2">
            <UploadCloud size={48} className="stroke-[2.5]" />
          </div>
          <h3 className="text-2xl font-bold text-slate-700">Drag & Drop your PDF here</h3>
          <p className="text-slate-500 font-medium text-lg">or click to browse from your computer</p>
        </div>
      </motion.div>
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <div className="bg-white p-6 rounded-3xl shadow-sm border-2 border-slate-100">
          <div className="text-4xl mb-4">📖</div>
          <h4 className="font-bold text-slate-700 text-lg">Bite-sized Summaries</h4>
          <p className="text-sm text-slate-500 font-medium mt-2">Long texts broken into easy chunks</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border-2 border-slate-100">
          <div className="text-4xl mb-4">🗂️</div>
          <h4 className="font-bold text-slate-700 text-lg">Flashcards</h4>
          <p className="text-sm text-slate-500 font-medium mt-2">Quick concept review</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border-2 border-slate-100">
          <div className="text-4xl mb-4">🎮</div>
          <h4 className="font-bold text-slate-700 text-lg">Gamified Quizzes</h4>
          <p className="text-sm text-slate-500 font-medium mt-2">Test your knowledge with rewards</p>
        </div>
      </div>
    </div>
  );
}
