import { GoogleGenAI, Type } from "@google/genai";
import { TreatmentPlan, ClinicalNote } from "../types";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found. Please set process.env.API_KEY");
  }
  return new GoogleGenAI({ apiKey });
};

// 1. AI Dental Diagnosis (Computer Vision Mock - using Gemini Vision)
export const analyzeDentalImage = async (base64Image: string): Promise<TreatmentPlan | null> => {
  const ai = getAiClient();
  
  const prompt = `
    Analyze this dental image (intraoral photo or x-ray). 
    Identify issues such as cavities, gum inflammation, plaque, or misalignment.
    Generate a treatment plan based on findings.
    
    Return strictly a JSON object.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: base64Image } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diagnosis: { type: Type.STRING },
            priority: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
            aiAnalysis: { type: Type.STRING },
            totalCost: { type: Type.NUMBER },
            procedures: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  cost: { type: Type.NUMBER },
                  duration: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) return null;
    return JSON.parse(jsonText) as TreatmentPlan;
  } catch (error) {
    console.error("Error analyzing image:", error);
    return null;
  }
};

// 2. AI Treatment Plan Generator (Text-based)
export const generateTreatmentPlan = async (symptoms: string, age: number): Promise<TreatmentPlan | null> => {
  const ai = getAiClient();
  const prompt = `
    Generate a dental treatment plan for a patient.
    Age: ${age}
    Symptoms/History: ${symptoms}
    
    Return a JSON object.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diagnosis: { type: Type.STRING },
            priority: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
            aiAnalysis: { type: Type.STRING },
            totalCost: { type: Type.NUMBER },
            procedures: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  cost: { type: Type.NUMBER },
                  duration: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });
    return JSON.parse(response.text || "{}") as TreatmentPlan;
  } catch (error) {
    console.error("Treatment plan error:", error);
    return null;
  }
};

// 3. AI Clinical Notes (Voice/Text -> Structured)
export const structureClinicalNote = async (rawText: string): Promise<ClinicalNote['structuredData'] | null> => {
  const ai = getAiClient();
  const prompt = `
    Convert the following unstructured dentist voice note into a structured medical record (SOAP format simplified).
    Raw Note: "${rawText}"
    
    Return JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            chiefComplaint: { type: Type.STRING },
            observations: { type: Type.STRING },
            plan: { type: Type.STRING }
          }
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Note structuring error:", error);
    return null;
  }
};

// 4. AI Receptionist Chat
export const chatWithReceptionist = async (message: string, context: string): Promise<string> => {
  const ai = getAiClient();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: message,
      config: {
        systemInstruction: `You are 'SmileBot', a polite, professional dental clinic receptionist. 
        Help users book appointments, explain procedures, and answer pricing queries.
        Keep it brief and friendly.
        Context: ${context}`
      }
    });
    return response.text || "I can help you book an appointment. Could you please provide more details?";
  } catch (error) {
    return "I'm having trouble connecting to the schedule. Please try again.";
  }
};
