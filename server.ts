import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Init Gemini
  let ai: GoogleGenAI | null = null;
  try {
    if (process.env.GEMINI_API_KEY) {
      ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    } else {
      console.warn("GEMINI_API_KEY not set. Chatbot will not function.");
    }
  } catch (e) {
    console.warn("Failed to initialize GoogleGenAI", e);
  }

  // API Route for Chatbot
  app.post("/api/chat", async (req, res) => {
    if (!ai) {
      return res.status(503).json({ reply: "[ERR] AI module offline. Missing or invalid GEMINI_API_KEY." });
    }

    try {
      const { message, history } = req.body;

      let historyString = history.map((msg: any) => `${msg.role.toUpperCase()}: ${msg.content}`).join('\n');
      
      const prompt = `You are the AI assistant for ContentFlow OS, a platform built to orchestrate large language model agents at machine speed.
Keep answers concise, technical, and match the 'Operator OS' theme (minimalist, terminal vibes, no fluff). 
Here is the previous conversation:
${historyString}

USER: ${message}
ASSISTANT:`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      res.json({ reply: response.text });
    } catch (error) {
      console.error("Chat API Error:", error);
      res.status(500).json({ reply: "[ERR] Core failure during inference phase." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
