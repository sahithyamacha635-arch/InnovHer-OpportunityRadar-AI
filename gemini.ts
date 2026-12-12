
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export const generateCareerAdvice = async (prompt: string, context?: string) => {
  if (!genAI) {
    // Fallback Mock Logic
    return "This is a simulated AI response. Please add a valid Gemini API Key in .env.local to see real-time career guidance.";
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const fullPrompt = `
      You are an elite career agent called "Radar AI". 
      Your goal is to help college students find internships, hackathons, and jobs.
      
      User Profile Context: ${context || "A motivated CS student looking for top-tier roles."}
      
      Student Inquiry: ${prompt}
      
      Respond in a professional, encouraging, and highly technical tone typical of Silicon Valley startup mentors. Keep the response concise but actionable. Use markdown for lists or bold text.
    `;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered a technical glitch while scanning opportunities. Please try again or check your API key.";
  }
};
