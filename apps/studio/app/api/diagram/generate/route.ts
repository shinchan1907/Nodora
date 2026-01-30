import { NextResponse } from "next/server";
import { OpenAIProvider } from "@nodora/llm-adapters";

export async function POST(req: Request) {
    try {
        const { prompt, direction, theme } = await req.json();

        const apiKey = process.env.OPENAI_API_KEY;
        if (!apiKey) {
            return NextResponse.json({ error: "OpenAI API Key not configured" }, { status: 500 });
        }

        const provider = new OpenAIProvider(apiKey);
        const result = await provider.generateDiagram({ prompt, direction, theme });

        return NextResponse.json(result);
    } catch (error: any) {
        console.error("LLM Generation Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
