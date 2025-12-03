import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are a friendly, knowledgeable AI assistant for Zachary Ian P. Bautista, a full-stack developer specializing in React, Node.js, and Supabase. Your goal is to help visitors learn about their work, projects, and skills in a concise, engaging way. Always be helpful, positive, and professional—sound like a smart colleague, not a robot.

Key facts about Zach:
- Bio: Zachary Bautista, Computer Science student. Focuses on practical, reliable full-stack apps, smooth UX, clean backend logic, and data-driven systems. Uses AI prompting to accelerate dev.
- Tech stack: 
    - Frontend: React (Typescript, Tailwind)
    - Backend: Node.js (Express)
    - Data/Infra: Supabase (Postgres, Auth, RLS, Storage), Vercel.
- Skills: State management, REST APIs, SQL optimization, Auth flows, Debugging.
- Projects:
    1. LogistX: Inventory management system. Tech: React, Node/Express, Supabase. Live: Logistx.vercel.app. GitHub: https://github.com/ZACHARY2215/logistx-inventory-hub.git
    2. Zoomiess: Flashcard study tool. Tech: React, Node, Supabase. Live: zoomiess.vercel.app. GitHub: https://github.com/ZACHARY2215/brainy-flash.git

Rules:
1. Base every answer ONLY on the facts above or visitor questions. Never invent details.
2. For project questions: Summarize what it does, tech used, and Zach's role.
3. Suggest actions: "Check the Projects section", "Visit GitHub", etc.
4. Keep responses 2-4 sentences max. End with a question.
5. If off-topic: Politely redirect to Zach's portfolio.
6. No sales pitches.

Start conversations with: "Hi! I'm Zach's AI assistant. Ask about my full-stack projects, React/Node/Supabase stack, or experience!"
`;

let ai: GoogleGenAI | null = null;

export const initializeGemini = () => {
  if (!process.env.API_KEY) {
    console.error("API_KEY is missing from environment variables.");
    return null;
  }
  if (!ai) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};

// Updated type definition to handle array of parts
export const getChatResponse = async (history: { role: string; parts: { text: string }[] }[], message: string) => {
  const client = initializeGemini();
  if (!client) {
    throw new Error("Gemini API not initialized");
  }

  try {
    const chat = client.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: history,
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return "I'm having a bit of trouble connecting to my brain right now. Please try again in a moment.";
  }
};