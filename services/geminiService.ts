

import { GoogleGenAI, Type } from "@google/genai";
import type { GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a check to ensure the API key is available.
  // In the target environment, process.env.API_KEY will be set.
  console.warn("API_KEY environment variable not set. Using a placeholder.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || "YOUR_API_KEY_IS_NOT_SET" });

const handleApiError = (error: unknown, defaultMessage: string, rateLimitMessage: string): string => {
    console.error("Error calling Google AI API:", error);
    const errorMessage = JSON.stringify(error);
    if (errorMessage.includes('429') || errorMessage.includes('RESOURCE_EXHAUSTED')) {
        return rateLimitMessage;
    }
    return defaultMessage;
}

export const generateGeminiContent = async (prompt: string): Promise<string> => {
  if (!API_KEY) {
    return Promise.resolve("Ralat: API Key tidak ditetapkan. Sila tetapkan pembolehubah persekitaran API_KEY.");
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        // Disable thinking for faster, more direct responses suitable for this app's creative tasks.
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    return handleApiError(
        error, 
        "Maaf, AI tidak dapat memberikan idea buat masa ini. Sila cuba lagi.",
        "Had kadar panggilan API telah dicapai. Sila tunggu sebentar sebelum mencuba lagi."
    );
  }
};

export const generateCustomerSegments = async (customers: any[]): Promise<any> => {
    if (!API_KEY) {
        throw new Error("Ralat: API Key tidak ditetapkan.");
    }

    const prompt = `
        You are a CRM analyst for CORNMAN, a cool, urban corn-in-a-cup brand. Analyze the following list of customers and segment them into THREE groups based on the rules provided in the JSON schema.
        1.  **JUARA JENAMA (Brand Champions):** High total spending, seen recently. These are your most valuable customers.
        2.  **BAKAT BARU (New Talent):** Low total spending, but seen very recently. They are new or infrequent but active.
        3.  **BERISIKO HILANG (At Risk):** Haven't been seen in a long time, regardless of their total spending.

        Here is the customer data:
        ${JSON.stringify(customers, null, 2)}
      `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        "JUARA JENAMA": {
                            type: Type.ARRAY,
                            description: "High total spending, seen recently. These are your most valuable customers.",
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    id: { type: Type.STRING },
                                    name: { type: Type.STRING },
                                    phone: { type: Type.STRING },
                                    lastSeen: { type: Type.STRING },
                                    totalSpent: { type: Type.NUMBER },
                                }
                            }
                        },
                        "BAKAT BARU": {
                            type: Type.ARRAY,
                            description: "Low total spending, but seen very recently. They are new or infrequent but active.",
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    id: { type: Type.STRING },
                                    name: { type: Type.STRING },
                                    phone: { type: Type.STRING },
                                    lastSeen: { type: Type.STRING },
                                    totalSpent: { type: Type.NUMBER },
                                }
                            }
                        },
                        "BERISIKO HILANG": {
                            type: Type.ARRAY,
                            description: "Haven't been seen in a long time, regardless of their total spending.",
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    id: { type: Type.STRING },
                                    name: { type: Type.STRING },
                                    phone: { type: Type.STRING },
                                    lastSeen: { type: Type.STRING },
                                    totalSpent: { type: Type.NUMBER },
                                }
                            }
                        }
                    }
                }
            }
        });
        return JSON.parse(response.text);
    } catch (error) {
        console.error("Error generating customer segments:", error);
        throw new Error("Gagal menjana segmen pelanggan. Sila cuba lagi.");
    }
};

export const generateGroundedContent = async (prompt: string): Promise<{ text: string; sources: any[] | undefined }> => {
    if (!API_KEY) {
        return Promise.resolve({ text: "Ralat: API Key tidak ditetapkan.", sources: [] });
    }
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                tools: [{ googleSearch: {} }],
            },
        });
        return {
            text: response.text,
            sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks,
        };
    } catch (error) {
        const text = handleApiError(
            error,
            "Maaf, AI tidak dapat memberikan respon buat masa ini. Sila cuba lagi.",
            "Had kadar panggilan API telah dicapai. Sila tunggu sebentar sebelum mencuba lagi."
        );
        return { text, sources: [] };
    }
};

export const scanReceipt = async (base64Image: string): Promise<any> => {
  if (!API_KEY) {
    return Promise.reject("Ralat: API Key tidak ditetapkan.");
  }

  try {
    const imagePart = {
        inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image,
        },
    };
    const textPart = { text: "Extract all line items from this receipt. For each item, provide a description and the total amount. Also provide the date of the receipt. The category should be one of: 'Bahan Mentah', 'Peralatan', 'Pemasaran', 'Utiliti', 'Lain-lain'." };
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, textPart] },
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    date: { type: Type.STRING, description: 'Tarikh resit dalam format YYYY-MM-DD.' },
                    items: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                description: { type: Type.STRING },
                                amount: { type: Type.NUMBER },
                                category: { type: Type.STRING }
                            },
                        }
                    }
                }
            }
        }
    });
    
    return JSON.parse(response.text);

  } catch (error) {
      console.error("Error scanning receipt:", error);
      throw new Error("Gagal mengimbas resit. Sila pastikan imej jelas dan cuba lagi.");
  }
};


export const generateImage = async (prompt: string): Promise<string> => {
  if (!API_KEY) {
    console.error("API Key not configured. Cannot generate image.");
    return "Ralat: API Key tidak ditetapkan.";
  }

  try {
    const response = await ai.models.generateImages({
      model: 'imagen-3.0-generate-002',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '1:1',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    } else {
      return "Ralat: Tiada imej dijanakan.";
    }
  } catch (error) {
    return handleApiError(
        error, 
        "Ralat: Gagal menjana imej. Sila cuba lagi.",
        "Had kadar panggilan API untuk imej telah dicapai. Sila tunggu sebentar."
    );
  }
};

export const generateVideo = async (prompt: string, onUpdate: (message: string) => void): Promise<string> => {
  if (!API_KEY) {
      return "Ralat: API Key tidak ditetapkan.";
  }
  try {
      onUpdate("Memulakan penjanaan video...");
      let operation = await ai.models.generateVideos({
          model: 'veo-2.0-generate-001',
          prompt: prompt,
          config: { numberOfVideos: 1 }
      });

      const updates = ["AI sedang membuat papan cerita...", "Menjana aset visual...", "Merangka babak utama...", "Menyusun bingkai...", "Melakukan pem-post-prosesan...", "Menambah sentuhan akhir..."];
      let updateIndex = 0;

      while (!operation.done) {
          onUpdate(updates[updateIndex % updates.length]);
          updateIndex++;
          await new Promise(resolve => setTimeout(resolve, 10000));
          operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        onUpdate("Penjanaan video selesai. Memuat turun...");
        // Fetching and converting to blob URL for display
        const response = await fetch(`${downloadLink}&key=${API_KEY}`);
        const blob = await response.blob();
        return URL.createObjectURL(blob);
      } else {
        return "Ralat: Pautan video tidak dijumpai selepas penjanaan selesai.";
      }

  } catch (error) {
      return handleApiError(
          error,
          "Ralat: Gagal menjana video. Sila cuba lagi.",
          "Had kadar panggilan API untuk video telah dicapai. Sila tunggu sebentar."
      );
  }
};