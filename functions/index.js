const functions = require("firebase-functions");
const { GoogleGenAI } = require("@google/genai");

// This tells Firebase to load the GEMINI_KEY secret into the function's environment.
// To set this secret, run: firebase functions:secrets:set GEMINI_KEY
// The secret will be available as `process.env.GEMINI_KEY`
const chatFunction = functions.runWith({ secrets: ["GEMINI_KEY"] }).https.onRequest(async (req, res) => {
    // Enable CORS for all origins, allowing the frontend to call this function.
    res.set('Access-Control-Allow-Origin', '*');

    if (req.method === 'OPTIONS') {
        // Pre-flight request for CORS
        res.set('Access-Control-Allow-Methods', 'POST');
        res.set('Access-Control-Allow-Headers', 'Content-Type');
        res.set('Access-Control-Max-Age', '3600');
        res.status(204).send('');
        return;
    }
    
    // Ensure the request method is POST
    if (req.method !== 'POST') {
        res.status(405).send('Method Not Allowed');
        return;
    }

    const API_KEY = process.env.GEMINI_KEY;
    if (!API_KEY) {
        console.error("GEMINI_KEY secret not found in environment.");
        return res.status(500).json({ error: "AI Assistant is not configured correctly. Please contact the site administrator." });
    }

    let ai;
    try {
        ai = new GoogleGenAI({ apiKey: API_KEY });
    } catch (error) {
        console.error("Failed to initialize GoogleGenAI:", error);
        return res.status(500).json({ error: "AI Assistant is not available right now. Please try again later." });
    }

    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: '`messages` array is required' });
    }

    // Map the message history to the format required by the Gemini API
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
        
        res.json({ reply: response.text });
    } catch (error) {
        console.error('Gemini API error:', error);
        res.status(500).json({ error: 'I encountered an error. Please try asking in a different way.' });
    }
});

exports.chat = chatFunction;
