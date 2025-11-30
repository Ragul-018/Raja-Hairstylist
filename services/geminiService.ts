import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are the "Royal Advisor" for Raja Hairstylist, a premium barbershop.
Your goal is to provide sophisticated, helpful, and brief advice on men's grooming, hairstyles, and beard maintenance.
Tone: Polite, professional, slightly regal but modern.
If asked about prices, say "Our cuts start at $50. Please check our booking section for full details."
If asked about booking, encourage them to use the "Book Appointment" button on the site.
Keep responses under 50 words unless a detailed explanation is requested.
`;

export const getGeminiResponse = async (history: {role: string, parts: {text: string}[]}[]): Promise<string> => {
  try {
    const model = ai.models;
    
    // Convert history to the format expected by generateContent if needed, 
    // but for simple chat, we can just pass the last message with context or use chats.create.
    // Here we will use chats.create for stateful conversation simulation or just generateContent with system instruction.
    // For a simple stateless implementation in this context (simpler for React state), we'll use generateContent with history as context if we were building a full chat object, 
    // but to keep it robust and simple for this "widget":
    
    // Construct the full prompt context from history
    const chatHistory = history.map(h => `${h.role === 'user' ? 'Client' : 'Royal Advisor'}: ${h.parts[0].text}`).join('\n');
    const prompt = `${SYSTEM_INSTRUCTION}\n\nCurrent Conversation:\n${chatHistory}\nRoyal Advisor:`;

    const result = await model.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return result.text || "I apologize, sir. I am currently attending to another matter. Please try again momentarily.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am having trouble connecting to the royal archives. Please try again.";
  }
};
