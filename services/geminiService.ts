import { GoogleGenAI, Type, Schema, Content } from "@google/genai";
import { Message, RecommendationResult } from "../types";

const API_KEY = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey: API_KEY });
const MODEL_NAME = 'gemini-3-flash-preview';

export const startInterview = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: [
        {
          role: 'user',
          parts: [{ text: "You are a friendly, enthusiastic university career counselor. Start an interview with me to find my perfect university program. Ask me the first question. It should be broad and welcoming, asking about what I generally enjoy doing in my free time. Keep it short and conversational." }]
        }
      ]
    });
    return response.text || "Hello! Ready to find your future? What do you enjoy doing in your spare time?";
  } catch (error) {
    console.error("Error starting interview:", error);
    throw error;
  }
};

export const getNextQuestion = async (history: Message[]): Promise<string> => {
  try {
    // Construct the conversation history for the model
    const contents: Content[] = [
      {
        role: 'user',
        parts: [{ text: "You are a friendly university career counselor. We are having a conversation to determine my ideal major. Ask me the next question based on my previous answers. Keep it simple, short, and engaging. Do not repeat questions. Focus on subjects, work style, social preferences, or hobbies." }]
      },
      ...history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }))
    ];

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: contents,
    });

    return response.text || "Tell me more about what subjects you like at school.";
  } catch (error) {
    console.error("Error getting next question:", error);
    throw error;
  }
};

export const analyzeAndRecommend = async (history: Message[]): Promise<RecommendationResult> => {
  try {
    const responseSchema: Schema = {
      type: Type.OBJECT,
      properties: {
        summary: {
          type: Type.STRING,
          description: "A warm, personalized summary of the user's personality and strengths based on the interview."
        },
        programs: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Name of the university program/major" },
              description: { type: Type.STRING, description: "Brief description of what this program involves" },
              matchReason: { type: Type.STRING, description: "Why this specifically fits the user's answers" },
              potentialCareers: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "List of 3 potential job titles"
              }
            },
            required: ["title", "description", "matchReason", "potentialCareers"],
          }
        }
      },
      required: ["summary", "programs"]
    };

    const contents: Content[] = [
      ...history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      })),
      {
        role: 'user',
        parts: [{ text: "Based on our conversation above, please analyze my profile and recommend 3 university programs that would be a perfect fit. Return the result in JSON format." }]
      }
    ];

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: contents,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    return JSON.parse(text) as RecommendationResult;
  } catch (error) {
    console.error("Error generating recommendations:", error);
    throw error;
  }
};
