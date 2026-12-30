import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email, action, tone } = await request.json();

    // Check API key
    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json(
        { error: "OpenRouter API key is missing." },
        { status: 500 }
      );
    }

    // Validate email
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

    // Available actions
    const instructions: Record<string, string> = {
      polish:
        "Polish this email. Improve grammar, clarity and professionalism while preserving its meaning.",

      reply:
        "Write a thoughtful and appropriate reply to this incoming email. Do not invent personal information.",

      shorten:
        "Shorten this email while preserving all important information.",
    };

    if (typeof action !== "string" || !instructions[action]) {
      return NextResponse.json(
        { error: "Invalid action." },
        { status: 400 }
      );
    }

    const selectedTone =
      typeof tone === "string" && tone.trim()
        ? tone.trim().slice(0, 50)
        : "Professional";

    const prompt = `
You are MailMate, an AI email assistant.

Task: ${instructions[action]}
Tone: ${selectedTone}

Rules:
- Sound natural and human.
- Avoid unnecessary jargon.
- Preserve the original meaning.
- Do not invent personal information.
- Return only the final email.

Email:
${email}
`;

    console.log("Starting OpenRouter request...");

    // Send request to OpenRouter's free model router
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "X-Title": "MailMate",
        },

        body: JSON.stringify({
          model: "openrouter/free",

          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],

          stream: true,
        }),

        cache: "no-store",
        signal: AbortSignal.timeout(120000),
      }
    );

    // Handle API errors before starting the stream
    if (!response.ok) {
      const errorDetails = await response.text();

      console.error(
        "OpenRouter API error:",
        response.status,
        errorDetails
      );

      return NextResponse.json(
        {
          error:
            response.status === 429
              ? "OpenRouter rate limit reached. Please try again later."
              : "Unable to generate your email. Please try again.",
        },
        { status: response.status }
      );
    }

    if (!response.body) {
      return NextResponse.json(
        { error: "No response received from OpenRouter." },
        { status: 502 }
      );
    }

    console.log("OpenRouter stream connected.");

    // Convert OpenRouter's SSE stream into plain text
    const readableStream = new ReadableStream({
      async start(controller) {
        const reader = response.body!.getReader();
        const decoder = new TextDecoder();

        let buffer = "";

        try {
          while (true) {
            const { done, value } = await reader.read();

            if (done) break;

            buffer += decoder.decode(value, { stream: true });

            const lines = buffer.split("\n");

            // Keep the incomplete line for the next chunk
            buffer = lines.pop() || "";

            for (const line of lines) {
              const trimmedLine = line.trim();

              if (!trimmedLine.startsWith("data:")) {
                continue;
              }

              const data = trimmedLine.slice(5).trim();

              if (!data || data === "[DONE]") {
                continue;
              }

              try {
                const parsed = JSON.parse(data);

                const content =
                  parsed.choices?.[0]?.delta?.content;

                if (typeof content === "string" && content) {
                  controller.enqueue(
                    new TextEncoder().encode(content)
                  );
                }
              } catch {
                // Ignore incomplete or non-JSON SSE messages
              }
            }
          }

          // Process any remaining buffered data
          buffer += decoder.decode();

          if (buffer.trim().startsWith("data:")) {
            const data = buffer.trim().slice(5).trim();

            if (data && data !== "[DONE]") {
              try {
                const parsed = JSON.parse(data);
                const content =
                  parsed.choices?.[0]?.delta?.content;

                if (typeof content === "string" && content) {
                  controller.enqueue(
                    new TextEncoder().encode(content)
                  );
                }
              } catch {
                // Ignore incomplete final message
              }
            }
          }

          controller.close();
        } catch (error) {
          console.error("OpenRouter streaming error:", error);
          controller.error(error);
        } finally {
          reader.releaseLock();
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
    console.error("MailMate API error:", error);

    return NextResponse.json(
      { error: "Unable to generate your email." },
      { status: 500 }
    );
  }
}