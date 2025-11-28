import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeReportText = async (text: string): Promise<{ severity: string; category: string; summary: string }> => {
  if (!apiKey) {
    console.warn("API Key not found, returning mock analysis");
    return {
      severity: "media",
      category: "Incidente General",
      summary: "Análisis no disponible (sin API Key)"
    };
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Analiza el siguiente reporte de seguridad ciudadana: "${text}".
      Devuelve un objeto JSON con los siguientes campos:
      - severity: "baja", "media", "alta", o "critica"
      - category: Una categoría corta (ej: Robo, Asalto, Vandalismo, Sospechoso, Tráfico)
      - summary: Un resumen de 10 palabras o menos.
      
      Responde SOLO con el JSON.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const responseText = response.text;
    if (!responseText) throw new Error("No response from AI");

    return JSON.parse(responseText);
  } catch (error) {
    console.error("Error analyzing report with Gemini:", error);
    return {
      severity: "desconocida",
      category: "Error de Análisis",
      summary: "No se pudo procesar el texto."
    };
  }
};
