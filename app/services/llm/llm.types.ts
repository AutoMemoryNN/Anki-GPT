export enum LLM_PROVIDERS_NAME {
    OPEN_AI = 'openai',
    CLAUDE = 'claude',
    GEMINI = 'gemini',
    LOCAL = 'local',
}

export interface LlmMessage {
    content: string;
}

export interface LlmResponse {
    text: string;
}
