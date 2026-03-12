import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface CareerAdvice {
  suitableJobs: string[];
  suitableMajors: string[];
  otherSuggestions: string;
}

export async function generateCareerAdvice(mbtiType: string): Promise<CareerAdvice> {
  const prompt = `Based on the MBTI personality type "${mbtiType}", provide career aptitude advice in Traditional Chinese (Taiwan). 
  Include suitable job types, suitable majors, and other relevant suggestions.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          suitableJobs: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of suitable job titles or categories."
          },
          suitableMajors: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of suitable academic majors."
          },
          otherSuggestions: {
            type: Type.STRING,
            description: "Additional advice or insights for this personality type."
          }
        },
        required: ["suitableJobs", "suitableMajors", "otherSuggestions"]
      }
    }
  });

  try {
    const text = response.text || "{}";
    // Remove markdown code blocks if present
    const cleanJson = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanJson) as CareerAdvice;
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return {
      suitableJobs: ["職涯顧問", "專案經理", "技術專家"],
      suitableMajors: ["心理學", "企業管理", "資訊工程"],
      otherSuggestions: "建議多探索不同領域，找到最適合自己的熱情所在。您的性格具有獨特的潛力！"
    };
  }
}
