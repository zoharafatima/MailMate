import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email, action, tone } = await request.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Gemini API key is missing." },
        { status: 500 }
      );
    }

    if (
      typeof email !== "string" ||
      !email.trim() ||
      email.length > 12000
    ) {
      return NextResponse.json(
        { error: "Please provide valid email text." },
        { status: 400 }
      );
    }

    const instructions: Record<string, string> = {
      polish:
        "Polish this email. Improve grammar, clarity and professionalism while preserving its meaning.",
      reply:
        "Write a thoughtful and appropriate reply to this incoming email. Do not invent personal information.",
      shorten:
        "Shorten this email while preserving all important information.",
    };

    if (!instructions[action]) {
      return NextResponse.json(
        { error: "Invalid action." },
        { status: 400 }
      );
    }

    const prompt = `
      You are MailMate, an AI email assistant.

      Task: ${instructions[action]}
      Tone: ${tone || "Professional"}

      Rules:
      - Sound natural and human.
      - Avoid unnecessary jargon.
      - Preserve the original meaning.
      - Return only the final email.

      Email:
      ${email}
    `;

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const startTime = Date.now();
    console.log("Starting Gemini request:", startTime);

    const stream = await ai.interactions.create({

      model: "gemini-3.8-flash",
      input: prompt,
      store: false,
      stream: true,
      generation_config: {
        thinking_level: "low",
      },
    });
    console.log("Gemini stream connected");

    const readableStream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();

        try {
          for await (const event of stream) {
             console.log(
              `Elapsed: ${Date.now() - startTime}ms`,
              "Event:",
              event.event_type
             );
            if (
              event.event_type === "step.delta" &&
              event.delta.type === "text"
            ) {
              controller.enqueue(
                encoder.encode(event.delta.text)
              );
            }
          }

          controller.close();
        } catch (error) {
          console.error("Gemini streaming error:", error);
          controller.error(error);
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
      },
    });

  } catch (error) {
    console.error("Gemini error:", error);

    return NextResponse.json(
      { error: "Unable to generate your email." },
      { status: 500 }
    );
  }
}