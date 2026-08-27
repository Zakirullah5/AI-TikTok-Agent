import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "AI TikTok Agent backend is running",
  });
});

app.post("/api/generate", async (req, res) => {
  try {
    const {
      topic,
      language = "Urdu",
      category = "General Knowledge",
      imageStyle = "Cinematic Realistic",
    } = req.body;

    if (!topic || !topic.trim()) {
      return res.status(400).json({
        success: false,
        message: "Topic is required",
      });
    }

    const prompt = `
You are an expert TikTok content creator.

Create content for a TikTok educational/social-media post.

Topic:
${topic}

Language:
${language}

Category:
${category}

Image Style:
${imageStyle}

Return ONLY valid JSON in this exact structure:

{
  "title": "short attractive TikTok title",
  "caption": "engaging TikTok caption",
  "hashtags": ["#hashtag1", "#hashtag2", "#hashtag3", "#hashtag4", "#hashtag5"],
  "imagePrompt": "detailed AI image generation prompt",
  "shortText": "short text that can appear on the image"
}

Requirements:
- Title should be catchy.
- Caption should be suitable for TikTok.
- Give exactly 5 hashtags.
- Image prompt should describe a professional, high-quality image.
- Keep the content suitable for a general audience.
- Write the result in ${language}.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text;

    let result;

    try {
      result = JSON.parse(text);
    } catch {
      return res.status(500).json({
        success: false,
        message: "Gemini returned invalid JSON",
        raw: text,
      });
    }

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Gemini Error:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Gemini request failed",
    });
  }
});

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`AI TikTok Agent API running on http://localhost:${PORT}`);
});