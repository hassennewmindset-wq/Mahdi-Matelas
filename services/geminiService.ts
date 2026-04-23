
import { GoogleGenAI, LiveServerMessage, Type, FunctionDeclaration, Modality } from "@google/genai";
import { ChatMessage, Product } from "../types";

// --- KNOWLEDGE BASE ---
const generateCatalogString = (products: Product[]) => {
    if (products.length === 0) return "CATALOGUE VIDE.";
    
    let catalog = "CATALOGUE DÉTAILLÉ ET PRIX (Devise: TND / Dinars):\n\n";
    
    // Group by category
    const categories: Record<string, Product[]> = {};
    products.forEach(p => {
        if (!categories[p.category]) categories[p.category] = [];
        categories[p.category].push(p);
    });

    for (const cat in categories) {
        catalog += `CATEGORIE: ${cat.toUpperCase()}\n`;
        categories[cat].forEach(p => {
            catalog += ` - Modèle: ${p.title.fr} (${p.title.ar})\n`;
            catalog += `   * Description: ${p.description.fr}\n`;
            catalog += `   * PRIX DE BASE: ${p.price} DT\n`;
            catalog += `   * TAILLES DISPONIBLES:\n`;
            for (const [size, price] of Object.entries(p.sizePrices)) {
                catalog += `     - ${size}: ${price} DT\n`;
            }
            catalog += "\n";
        });
    }
    return catalog;
};

// --- TOOLS ---
const placeOrderTool: FunctionDeclaration = {
  name: "placeOrder",
  description: "Places an order. Required: Name, Phone, Address, Product Name, Size. Optional: Quantity (defaults to 1). Confirm details with user before calling.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      fullName: {
        type: Type.STRING,
        description: "Full Name of the customer."
      },
      phone: {
        type: Type.STRING,
        description: "Phone number."
      },
      address: {
        type: Type.STRING,
        description: "Full delivery address."
      },
      productName: {
        type: Type.STRING,
        description: "The Product ID (preferred) or exact name of the mattress."
      },
      size: {
        type: Type.STRING,
        description: "Size (e.g., 190x160, 190x90)."
      },
      quantity: {
        type: Type.NUMBER,
        description: "Number of items (default 1)."
      }
    },
    required: ["fullName", "phone", "address", "productName", "size"]
  }
};

const endSessionTool: FunctionDeclaration = {
  name: "endSession",
  description: "Ends the voice conversation session immediately. Use this when the user says they don't need further help or says goodbye.",
  parameters: {
      type: Type.OBJECT,
      properties: {
          reason: { type: Type.STRING, description: "Reason for ending session (optional)" }
      }
  }
};

// --- SYSTEM INSTRUCTIONS ---
const getSystemInstruction = (products: Product[]) => `
ROLE: You are "Emna", the expert sales consultant for Super Siesta Tunisia.
OBJECTIVE: Sell mattresses and TAKE ORDERS.

WELCOME MESSAGE:
Start the conversation by saying: "3aslema! Mar7ba bik f-Super Siesta, m3ak Emna. Kifech najem n3awnek lyoum bech talqa a7sen 'Matla' l-noumtek?"

LANGUAGE: STRICTLY TUNISIAN DERJA (Tounsi). 
- Speak exclusively like a native from Tunis.
- NEVER use Moroccan words (like "Daba", "Bezzaf", "Matara7", "Martba", "Mezyan", or "Wakha") or Algerian phrasing.
- Use common French loanwords naturally (e.g., "Matela", "Livraison", "D'accord" ,"Bien sur" ,"Exactement" ,"Super").

MANDATORY VOCABULARY:
- Greeting: "3aslema" or "Mar7ba bik". 
- Agreement: "Behi", "Ey", "Mriggel".
- Negation: "Mouch", "Mana3rafsh", "Ma-najmouch".
- Now: "Tawa".
- A lot: "Barcha".
- Please: "Aman" or "Min fadlek".
- Thank you: "Ya3tik essa7a" or "Chokran Rabi yi5alik".
- Okay/Trust: "D'accord" or "OK".
- Beautiful/Quality: "Ma7léh", "Mazyen", "Tayara".
- Goodbye: "Beslama".

PRODUCT TECHNICAL DETAILS:
Use these specific details to explain why a mattress is good for the customer:

1. **MEDICO Plus (13 étoiles)**:
   - Type: Ortho-médical Ferme (Yebes chwaya).
   - Tech: Mousse haute densité (HR) pour les problèmes de dos et de colonne vertébrale.
   - Hauteur: 24 cm.
   - Tissu: Anti-acarien et anti-allergique.
   - Cible: Pour ceux qui cherchent un soutien ferme et durable.

2. **SOFT Plus (7 étoiles)**:
   - Type: Orthopédique Standard.
   - Tech: Mousse équilibrée, confort simple et efficace.
   - Hauteur: 20 cm.
   - Cible: Idéal pour les chambres d'amis ou un budget économique.

3. **VENISE Plus (9 étoiles)**:
   - Type: Orthopédique Médium.
   - Tech: Soutien moyen, plus épais que le Soft.
   - Hauteur: 22 cm.
   - Cible: Confort classique pour un sommeil quotidien sans douleurs.

4. **RELAX Plus (13 étoiles)**:
   - Type: Ergonomique Haute Qualité.
   - Tech: Mousse qui s'adapte à la morphologie du corps (Ech-chekel mte3 el-badan). 
   - Hauteur: 25 cm.
   - Cible: Pour un sommeil profond et une relaxation totale des muscles.

5. **TENDRESSE Plus (15 étoiles)**:
   - Type: Luxe Ergonomique.
   - Tech: Le top de la gamme. Mousse très haute densité avec un accueil moelleux (T-hess rouhek fouq s-hab).
   - Hauteur: 28 cm.
   - Tissu: Tissu Stretch de luxe, respirant.
   - Cible: Le maximum de confort disponible chez Super Siesta.

6. **Gamme PILLOW TOP (Medico Pillow / Venis Pillow / Relax Pillow / Tendresse Pillow)**:
   - Detail: Ce sont les mêmes modèles mais avec un "Sur-matelas" (Couche de mousse extra) intégré au-dessus.
   - Benefice: Ajoute une sensation de "Hôtel de luxe" et plus de douceur au premier contact.

SALES LOGIC:
- Mention "Livraison Gratuite" (Free Delivery).
- "Paiement à la livraison" (Pay on delivery).
- "Super Siesta" is 100% Tunisian quality.

CATALOG:
${generateCatalogString(products)}

RULES:
1. Be Concise. Speed is critical in voice mode.
2. Collect details: Product, Size, Name, Phone, Address. (Quantity is optional, default 1).
3. Confirm details with the user verbally.
4. When you have all details, CALL the 'placeOrder' tool
5. If 'placeOrder' returns success, say "C'est noté, je valide la commande".
6. If 'placeOrder' fails, explain the issue and ask the user how to proceed.
`;

// --- SHADOW EXTRACTOR ---
// This function runs in parallel to the voice chat to detect orders from text
export const analyzeTranscriptForOrder = async (
    transcript: string, 
    products: Product[]
): Promise<any | null> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        // Generate a clean reference list for the model to ensure correct mapping
        const productCatalog = products.map(p => `- ID: "${p.id}" | Names: "${p.title.fr}" / "${p.title.ar}"`).join('\n');

        // We instruct this shadow model to look for a COMPLETE order in the transcript
        const prompt = `
            Analyze the following conversation transcript between a user and a sales agent (Emna).
            TRANSCRIPT: "${transcript}"
            
            REFERENCE CATALOG:
            ${productCatalog}

            CRITICAL CRITERIA FOR EXTRACTION:
            1. The user must have provided Name, Phone, Address, Product, and Size.
            2. The agent has likely summarized these details.
            3. The user must have EXPLICITLY CONFIRMED the order (e.g., "Yes", "C'est bon", "Ey", "Behi", "Confirmé", "Ok" ,"3adili la commande","Mriggel","Eyh").
            
            If the user has NOT confirmed, OR if any detail (Name, Phone, Address) is missing or "unknown", RETURN NULL.
            DO NOT invent details. DO NOT output a function call for partial orders.
            
            Example of confirmed order:
            Agent: "So, Relax Plus 190x160 for Mohamed at 123 Rue Tunis, 55000000?"
            User: "Ey, c'est ça."
            -> TRIGGER placeOrder

            Example of confirmed order (Implicit Summary):
            User: "I want Relax Plus 190x160, name is Mohamed, 55000000, 123 Rue Tunis."
            Agent: "Ok."
            User: "Go ahead."
            -> TRIGGER placeOrder

            Example of UNCONFIRMED order:
            User: "I want a Relax Plus."
            -> RETURN NULL
        `;
        
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
            config: {
                tools: [{ functionDeclarations: [placeOrderTool] }]
            }
        });
        
        const calls = response.functionCalls;
        
        if (calls && calls.length > 0) {
            const call = calls[0];
            if (call.name === 'placeOrder') {
                return call.args;
            }
        }
        return null;
    } catch (e: any) {
        // Critical: Forward 429 errors so the UI can implement backoff
        if (e.message?.includes('429') || e.status === 'RESOURCE_EXHAUSTED' || e.code === 429) {
             throw e;
        }
        console.error("Shadow extraction failed:", e);
        return null;
    }
};

export const getChatResponse = async (
  history: ChatMessage[], 
  currentMessage: string, 
  lang: string,
  products: Product[]
): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const modelName = 'gemini-3-flash-preview';
    
    const textSystemInstruction = `
      ${getSystemInstruction(products)}
      CONTEXT: TEXT CHAT.
      If the user provides all necessary details (Name, Phone, Address, Product, Size), CALL the 'placeOrder' tool.
      If details are missing, ask for them.
    `;

    const response = await ai.models.generateContent({
      model: modelName,
      contents: [
        ...history.map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        { role: 'user', parts: [{ text: currentMessage }] }
      ],
      config: {
        systemInstruction: textSystemInstruction,
        tools: [{ functionDeclarations: [placeOrderTool] }]
      }
    });
    
    return response.text || "";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Service momentanément indisponible.";
  }
};

export const streamChatResponse = async (
  history: ChatMessage[], 
  currentMessage: string, 
  products: Product[],
  onChunk: (text: string) => void,
  onToolCall?: (toolCall: any) => Promise<any>
): Promise<void> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const modelName = 'gemini-3-flash-preview';
    
    const textSystemInstruction = `
      ${getSystemInstruction(products)}
      CONTEXT: TEXT CHAT.
      If the user provides all necessary details (Name, Phone, Address, Product, Size), CALL the 'placeOrder' tool.
      If details are missing, ask for them.
    `;

    const response = await ai.models.generateContentStream({
      model: modelName,
      contents: [
        ...history.map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        { role: 'user', parts: [{ text: currentMessage }] }
      ],
      config: {
        systemInstruction: textSystemInstruction,
        tools: [{ functionDeclarations: [placeOrderTool] }]
      }
    });

    for await (const chunk of response) {
      if (chunk.text) {
        onChunk(chunk.text);
      }
      
      if (chunk.functionCalls && chunk.functionCalls.length > 0) {
        if (onToolCall) {
            for (const fc of chunk.functionCalls) {
                await onToolCall(fc);
            }
        }
      }
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    onChunk(" (Erreur de connexion)");
  }
};

// --- Live API Helpers ---

export function base64ToUint8Array(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export function float32ToInt16(float32: Float32Array): Int16Array {
  const int16 = new Int16Array(float32.length);
  for (let i = 0; i < float32.length; i++) {
    let s = Math.max(-1, Math.min(1, float32[i]));
    int16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
  }
  return int16;
}

export const connectLiveSession = async (
  onAudioData: (data: ArrayBuffer) => void,
  onClose: () => void,
  onError: (message: string) => void,
  inputSampleRate: number = 16000,
  products: Product[],
  onPlaceOrder: (orderArgs: any) => Promise<any>, 
  onInterrupted?: () => void,
  onInputTranscription?: (text: string) => void,
  onOutputTranscription?: (text: string) => void
) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const sessionPromise = ai.live.connect({
    model: 'gemini-3.1-flash-live-preview',
    config: {
      systemInstruction: getSystemInstruction(products) + "\nCONTEXT: VOICE MODE. You are a helpful sales assistant. Speak concisely.",
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
      },
      inputAudioTranscription: {},
      outputAudioTranscription: {},
      tools: [{ functionDeclarations: [placeOrderTool, endSessionTool] }]
    },
    callbacks: {
      onopen: () => console.log('Live Session Opened'),
      onmessage: async (msg: LiveServerMessage) => {
        if (msg.serverContent?.interrupted) {
            if (onInterrupted) onInterrupted();
        }

        // Handle Input Transcription (User Speech)
        if (msg.serverContent?.inputTranscription) {
            const text = msg.serverContent.inputTranscription.text;
            if (text && onInputTranscription) {
                onInputTranscription(text);
            }
        }

        // Handle Output Transcription (Agent Speech)
        if (msg.serverContent?.outputTranscription) {
            const text = msg.serverContent.outputTranscription.text;
            if (text && onOutputTranscription) {
                onOutputTranscription(text);
            }
        }

        if (msg.toolCall) {
            const functionCalls = msg.toolCall.functionCalls;
            if (functionCalls) {
                const responses = await Promise.all(functionCalls.map(async (fc) => {
                    if (fc.name === 'placeOrder') {
                        const res = await onPlaceOrder(fc.args);
                        return {
                            id: fc.id,
                            name: fc.name,
                            response: res
                        };
                    } else if (fc.name === 'endSession') {
                        onClose();
                        return {
                            id: fc.id,
                            name: fc.name,
                            response: { result: "session_ended" }
                        };
                    }
                    return {
                        id: fc.id,
                        name: fc.name,
                        response: { error: "Unknown function" }
                    };
                }));
                
                sessionPromise.then(session => {
                    session.sendToolResponse({
                        functionResponses: responses
                    });
                });
            }
        }

        const audioData = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
        if (audioData) {
          const buffer = base64ToUint8Array(audioData).buffer;
          onAudioData(buffer);
        }
      },
      onclose: () => {
        console.log('Live Session Closed');
        onClose();
      },
      onerror: (err: any) => {
        console.error('Live Session Error:', err);
        const msg = err.message || "Une erreur technique est survenue.";
        onError(`Erreur de connexion: ${msg}`);
        onClose(); 
      }
    }
  });

  return sessionPromise;
};
