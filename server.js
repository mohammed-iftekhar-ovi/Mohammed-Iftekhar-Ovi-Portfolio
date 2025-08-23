const express = require('express');
const path = require('path');
const { GoogleGenAI } = require('@google/genai');

const app = express();
const port = process.env.PORT || 8080;

// Middleware to parse JSON bodies
app.use(express.json());

// --- SECURE API PROXY ---
let ai; // Keep AI instance in memory

const initializeAI = () => {
    if (!process.env.API_KEY) {
        console.error("API_KEY environment variable not set!");
        return;
    }
    if (!ai) {
        try {
            ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            console.log("GoogleGenAI initialized successfully.");
        } catch (error) {
            console.error("Failed to initialize GoogleGenAI:", error);
            ai = null; // Reset on failure
        }
    }
};

app.post('/api/chat', async (req, res) => {
    initializeAI(); // Ensure AI is initialized on first call
    
    if (!ai) {
        return res.status(500).json({ error: "AI Assistant is not available right now. Please try again later." });
    }

    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: '`messages` array is required' });
    }

    const contents = messages.map(msg => ({
        role: msg.sender === 'ai' ? 'model' : 'user',
        parts: [{ text: msg.text }],
    }));

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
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


// --- STATIC FILE SERVING ---
// Serve the built React application from the 'public' directory
const publicDir = path.join(__dirname, 'public');
app.use(express.static(publicDir));

// For any route not handled by the static files or API, serve the index.html
app.get('*', (req, res) => {
    res.sendFile(path.join(publicDir, 'index.html'));
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});