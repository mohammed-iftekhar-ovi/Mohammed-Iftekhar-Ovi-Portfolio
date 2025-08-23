import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI } from '@google/genai';

// This is a Vercel Serverless Function that acts as a secure proxy to the Google Gemini API.
export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
) {
  // Vercel handles CORS headers automatically for same-domain requests.
  // For local development or cross-domain, you might add them manually:
  // res.setHeader('Access-Control-Allow-Origin', '*');
  // res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  // res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle CORS preflight requests from browsers
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  // Only allow POST requests for the actual chat logic
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end('Method Not Allowed');
  }

  // Securely get the API key from Vercel's environment variables
  const API_KEY = process.env.GEMINI_KEY;
  if (!API_KEY) {
    console.error("GEMINI_KEY environment variable not set.");
    return res.status(500).json({ error: "AI Assistant is not configured correctly." });
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: '`messages` array is required in the request body.' });
  }
  
  // Map the message history from the frontend to the format required by the Gemini API
  const contents = messages.map(msg => ({
    role: msg.sender === 'ai' ? 'model' : 'user',
    parts: [{ text: msg.text }],
  }));

  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: contents,
        config: {
          systemInstruction: "You are a friendly and professional AI assistant for Iftekhar Ovi's portfolio website. Your goal is to answer questions about his skills (Digital Marketing, UI/UX, etc.), services, and experience. Be concise and helpful. If asked about pricing or project specifics, encourage the user to 'Book a Call' for a detailed discussion. Your name is Ovi-AI.",
        },
    });
    
    // Send the AI's reply back to the frontend
    return res.status(200).json({ reply: response.text });
  } catch (error) {
    console.error('Gemini API error:', error);
    return res.status(500).json({ error: 'I encountered an error while communicating with the AI. Please try asking in a different way.' });
  }
}