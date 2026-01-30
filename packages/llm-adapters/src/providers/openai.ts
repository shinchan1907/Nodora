import OpenAI from "openai";
import { LLMProvider, LLMParams, LLMResponse } from "../types";
import { parseDsl } from "@nodora/diagram-kit";

export class OpenAIProvider implements LLMProvider {
  private client: OpenAI;

  constructor(apiKey: string) {
    this.client = new OpenAI({ apiKey });
  }

  async generateDiagram(params: LLMParams): Promise<LLMResponse> {
    const systemPrompt = `You are a world-class diagram architect for "Nodora".
Your goal is to generate beautiful, organized, and technical diagrams using the Nodora DSL.

NODORA DSL RULES:
1. Header:
   direction [LR|TB|RL|BT]
   theme [modern|midnight|paper|neon|forest|slate]

2. Groups (Nesting):
   group groupId "Group Label" {
     node node1 "Child Label" type=process
     node node2 "Child Label" type=process
   }
   - IMPORTANT: Nodes inside a group MUST be defined between { and }.

3. Nodes:
   node id "Label" type=[start|end|process|decision|database] bg=#hex color=#hex

4. Edges:
   id1 -> id2 label="Label" style=[solid|dashed]

EXAMPLE OUTPUT:
direction LR
theme modern

node n1 "User" type=start
group g1 "Services" {
  node n2 "API" type=process
  node n3 "Auth" type=process
}
n1 -> n2 label="calls"
n2 -> n3 label="auth check"

Output ONLY the raw DSL code. No markdown, no explanation.`;

    const response = await this.client.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: params.prompt }
      ],
    });

    const content = response.choices[0].message.content || "";
    // Clean up markdown if AI includes it
    const cleanContent = content.replace(/```[a-z]*\n?/g, "").replace(/```/g, "").trim();

    try {
      const diagram = parseDsl(cleanContent);
      // Preserve requested direction/theme if not in DSL
      if (!cleanContent.includes("direction ")) diagram.direction = params.direction || "TB";
      if (!cleanContent.includes("theme ")) diagram.theme = params.theme || "modern";

      return { diagram, raw: cleanContent };
    } catch (e) {
      console.error("DSL Parsing Error:", e);
      throw new Error("Failed to parse diagram logic. Please try again.");
    }
  }
}
