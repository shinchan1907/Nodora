export interface LLMParams {
    prompt: string;
    direction?: "LR" | "RL" | "TB" | "BT";
    theme?: string;
}

export interface LLMResponse {
    diagram: any; // Canonical Diagram JSON
    raw?: string;
}

export interface LLMProvider {
    generateDiagram(params: LLMParams): Promise<LLMResponse>;
}
