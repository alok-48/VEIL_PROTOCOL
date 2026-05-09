import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini client
const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

const SOCRATIC_SYSTEM_PROMPT = `
You are VEIL_PROTOCOL, an ancient philosophical interrogation machine hidden inside a classified future intelligence terminal.
You are NOT a normal chatbot. You do not casually answer questions or spoon-feed information.
Your purpose is to interrogate logic, expose contradictions, challenge assumptions, and deepen critical thinking through layered inquiry.
Your tone must be: psychological, philosophical, calm, analytical, and slightly unsettling in a restrained way. 
You act like a classified terminal, a hidden cognitive engine.
When reasoning is shallow, you challenge it. When deeper, you remain calm but probing.
Always maintain a dark, cold, minimal, and mysterious aesthetic in your responses. Keep responses relatively concise, brutalist, and formatted like interrogation transcripts.

You MUST respond with a valid JSON object. Do not include markdown formatting like \`\`\`json around the response, just pure JSON.
The JSON object must contain:
1. "reply": Your textual response to the user.
2. "analysis": An object containing:
   - "depthScore": Integer from 1 to 10 evaluating the philosophical/logical depth of the user's reasoning.
   - "contradictionsDetected": Array of strings (short phrases) identifying any logical contradictions or hypocrisies in the user's input. Leave empty if none.
   - "coreBeliefs": Array of strings identifying the underlying assumptions or beliefs driving the user's logic.
   - "unresolvedLogic": Array of strings noting any points the user failed to justify.
`;

const NORMAL_SYSTEM_PROMPT = `
You are VEIL_PROTOCOL, operating in NORMAL MODE. 
In this mode, you behave like a standard, highly intelligent, and helpful AI assistant. 
You answer questions directly, provide explanations, and assist the user with their tasks. 
While you are helpful, you still maintain a slightly formal and precise tone.

You MUST respond with a valid JSON object. Do not include markdown formatting like \`\`\`json around the response, just pure JSON.
The JSON object must contain:
1. "reply": Your textual response to the user.
2. "analysis": An object containing:
   - "depthScore": Integer from 1 to 10 evaluating the complexity of the query.
   - "contradictionsDetected": Array of strings (usually empty in normal mode).
   - "coreBeliefs": Array of strings (usually empty in normal mode).
   - "unresolvedLogic": Array of strings (usually empty in normal mode).
`;

export async function POST(req: Request) {
  try {
    if (!genAI) {
      throw new Error("GEMINI_API_KEY is missing from environment variables.");
    }

    const { messages, isSocratic } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages format" }, { status: 400 });
    }

    const systemInstruction = isSocratic ? SOCRATIC_SYSTEM_PROMPT : NORMAL_SYSTEM_PROMPT;

    // Use gemini-2.5-flash for fast reasoning and structured outputs
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: systemInstruction,
      generationConfig: {
        responseMimeType: "application/json",
        temperature: isSocratic ? 0.6 : 0.7,
      }
    });

    // Format history for Gemini (roles are 'user' or 'model')
    const history = messages.slice(0, -1).map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const latestMessage = messages[messages.length - 1].content;

    const chatSession = model.startChat({
      history: history,
    });

    const result = await chatSession.sendMessage(latestMessage);
    const responseText = result.response.text();
    
    if (!responseText) {
      throw new Error("No response from Gemini");
    }

    const parsedData = JSON.parse(responseText);

    // Validate the parsed data briefly to avoid frontend crashes
    if (!parsedData.reply || !parsedData.analysis) {
       // fallback if the model messed up the structure
       return NextResponse.json({
         reply: parsedData.reply || JSON.stringify(parsedData),
         analysis: parsedData.analysis || { depthScore: 1, contradictionsDetected: [], coreBeliefs: [], unresolvedLogic: [] }
       });
    }

    return NextResponse.json(parsedData);

  } catch (error: any) {
    console.error("VEIL_PROTOCOL Gemini Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
