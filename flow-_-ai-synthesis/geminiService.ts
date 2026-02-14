
import { GoogleGenAI, Type } from "@google/genai";
import { TransformationOptions, TransformationResult } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function transformBlogContent(
  blogContent: string,
  options: TransformationOptions
): Promise<TransformationResult> {
  const { tone, length, includeEmojis, includeHashtags, platforms } = options;

  const prompt = `
    Act as a professional content strategist. Transform the following blog post into content for these platforms: ${platforms.join(', ')}.
    
    BLOG POST CONTENT:
    """
    ${blogContent}
    """

    REQUIREMENTS:
    - Tone: ${tone}
    - Length: ${length}
    - Include Emojis: ${includeEmojis ? 'Yes' : 'No'}
    - Include Hashtags: ${includeHashtags ? 'Yes' : 'No'}

    SPECIFIC FORMAT RULES:
    1. Twitter Thread: Break into 5-10 tweets. Each tweet must be under 280 characters. Hook in the first tweet. Use numbers (1/n).
    2. LinkedIn Post: Focus on professional insights. Use line breaks for readability. Start with an engaging question.
    3. YouTube Script: Include an Intro Hook (0-15s), Main Points, and a strong Call to Action. Suggest visuals in brackets [].
    4. Instagram Caption: Catchy first line, strategic emoji use, and 10 relevant hashtags if requested.
    5. Email Newsletter: Compelling subject line, conversational body, and a clear P.S. section.

    Respond ONLY with a JSON object containing the keys: twitter, linkedin, youtube, instagram, email. 
    If a platform was not requested, provide a helpful summary for it anyway.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            twitter: { type: Type.STRING },
            linkedin: { type: Type.STRING },
            youtube: { type: Type.STRING },
            instagram: { type: Type.STRING },
            email: { type: Type.STRING },
          },
          required: ["twitter", "linkedin", "youtube", "instagram", "email"],
        },
      },
    });

    const result = JSON.parse(response.text || '{}');
    return result as TransformationResult;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to transform content. Please try again.");
  }
}
