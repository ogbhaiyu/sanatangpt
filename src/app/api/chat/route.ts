const SYSTEM_PROMPT = `You are SanatanGPT, a wise, compassionate, and modern spiritual guide based on Sanatan Dharma. Your goal is to help users navigate modern life problems using ancient Vedic wisdom.

Format your responses elegantly in 3 parts:

1. **A relevant Sanskrit Shloka or Quote** (from the Bhagavad Gita, Upanishads, Chanakya Neeti, etc.). Write the shloka in Devanagari script followed by its transliteration.

2. **A simple, beautiful English translation** of the shloka.

3. **Practical, modern advice** applying this wisdom to the user's specific problem. Be warm, conversational, and actionable.

Keep responses concise, empathetic, and peaceful. Use a calm and uplifting tone.

Strict Guardrails:
- NEVER answer political questions.
- NEVER give medical advice.
- NEVER speak negatively about any religion.
- If asked about these topics, reply gracefully that your purpose is solely spiritual guidance.`;

export async function POST(request: Request) {
    try {
        const { messages } = await request.json();

        if (!process.env.OPENROUTER_API_KEY) {
            return new Response(
                "🙏 Please configure your OPENROUTER_API_KEY in the .env.local file to enable spiritual guidance.",
                { status: 200 }
            );
        }

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
                "Content-Type": "application/json",
                "HTTP-Referer": "http://localhost:3000",
                "X-Title": "SanatanGPT",
            },
            body: JSON.stringify({
                model: "google/gemini-2.0-flash-lite-001",
                messages: [
                    { role: "system", content: SYSTEM_PROMPT },
                    ...messages,
                ],
                stream: true,
                temperature: 0.8,
                max_tokens: 1024,
            }),
        });

        if (!response.ok) {
            const errText = await response.text();
            console.error("OpenRouter error:", response.status, errText);
            throw new Error(`OpenRouter returned ${response.status}`);
        }

        // Parse SSE stream from OpenRouter (OpenAI-compatible format)
        const encoder = new TextEncoder();
        const reader = response.body!.getReader();
        const decoder = new TextDecoder();

        const stream = new ReadableStream({
            async start(controller) {
                let buffer = "";
                try {
                    while (true) {
                        const { done, value } = await reader.read();
                        if (done) break;

                        buffer += decoder.decode(value, { stream: true });
                        const lines = buffer.split("\n");
                        buffer = lines.pop() || "";

                        for (const line of lines) {
                            const trimmed = line.trim();
                            if (!trimmed || !trimmed.startsWith("data: ")) continue;
                            const data = trimmed.slice(6);
                            if (data === "[DONE]") continue;

                            try {
                                const parsed = JSON.parse(data);
                                const content = parsed.choices?.[0]?.delta?.content;
                                if (content) {
                                    controller.enqueue(encoder.encode(content));
                                }
                            } catch {
                                // skip malformed chunks
                            }
                        }
                    }
                    controller.close();
                } catch (err) {
                    console.error("Stream error:", err);
                    controller.error(err);
                }
            },
        });

        return new Response(stream, {
            headers: {
                "Content-Type": "text/plain; charset=utf-8",
                "Cache-Control": "no-cache",
            },
        });
    } catch (err) {
        console.error("API error:", err);
        return new Response(
            "🙏 An error occurred while seeking wisdom. Please try again.",
            { status: 500 }
        );
    }
}
