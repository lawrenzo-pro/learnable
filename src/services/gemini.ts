import { GoogleGenAI, Type } from "@google/genai";
import { PDFDocument } from "pdf-lib";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function processFile(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  
  if (file.type === "application/pdf") {
    try {
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const pageCount = pdfDoc.getPageCount();
      
      if (pageCount > 1000) {
        // Create a new document with only the first 1000 pages
        const newPdf = await PDFDocument.create();
        const pagesToCopy = Array.from({ length: 1000 }, (_, i) => i);
        const copiedPages = await newPdf.copyPages(pdfDoc, pagesToCopy);
        copiedPages.forEach((page) => newPdf.addPage(page));
        
        const newPdfBytes = await newPdf.save();
        
        // Convert Uint8Array to base64
        let binary = '';
        const len = newPdfBytes.byteLength;
        for (let i = 0; i < len; i++) {
          binary += String.fromCharCode(newPdfBytes[i]);
        }
        return btoa(binary);
      }
    } catch (e) {
      console.warn("Could not process PDF with pdf-lib, falling back to original file", e);
    }
  }
  
  // Fallback for non-PDFs or if pdf-lib fails
  return new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
}

export interface CurriculumSection {
  title: string;
  summary: string;
  flashcards: { front: string; back: string }[];
  quiz: { question: string; options: string[]; correctAnswer: string; explanation: string }[];
}

export async function generateCurriculum(file: File): Promise<CurriculumSection[]> {
  const base64Data = await processFile(file);
  
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Data,
            mimeType: file.type,
          },
        },
        {
          text: "You are an expert educator specializing in neurodivergent learners (ADHD, dyslexia, autism). Divide the provided document into 3 to 5 manageable learning sections. For each section, provide a title, a short highly readable summary (use simple language, bullet points, bold key terms, and emojis), 3 to 5 flashcards for key concepts, and a 3-question multiple-choice quiz. The quiz questions should be clear, concise, and have 4 options, a correct answer, and a short encouraging explanation. IMPORTANT: Use strictly Markdown for formatting the summary. Do NOT use HTML tags like <ul>, <li>, <b>, etc.",
        },
      ],
    },
    config: {
      temperature: 0.2,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            flashcards: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  front: { type: Type.STRING },
                  back: { type: Type.STRING },
                },
                required: ["front", "back"],
              }
            },
            quiz: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  correctAnswer: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                },
                required: ["question", "options", "correctAnswer", "explanation"],
              }
            }
          },
          required: ["title", "summary", "flashcards", "quiz"],
        },
      },
    }
  });

  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("Failed to parse curriculum JSON", e);
    return [];
  }
}

