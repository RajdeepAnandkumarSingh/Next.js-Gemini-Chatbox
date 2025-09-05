// In app/api/chat/route.ts

import { GoogleGenerativeAI, Content } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || "");

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    if (!process.env.GOOGLE_API_KEY) {
      throw new Error("Missing GOOGLE_API_KEY in .env.local");
    }

    if (!messages || messages.length === 0) {
      throw new Error("No messages provided in request");
    }

    // Use the latest, most powerful model
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Separate the history from the new user message
    const lastMessage = messages[messages.length - 1];
    const history = messages.slice(0, messages.length - 1);

    // Format the history for the Gemini API
    const formattedHistory: Content[] = history.map((msg: any) => ({
      role: msg.role,
      parts: [{ text: msg.content || msg.text }],
    }));

    // Start a chat session with the formatted history
    const chat = model.startChat({
      history: formattedHistory,
    });

    // Send the new message to the model
    const result = await chat.sendMessage(lastMessage.content || lastMessage.text);

    const text = result.response.text();

    return NextResponse.json({ text });
  } catch (error: any) {
    console.error("Error calling Gemini API:", error.message, error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}