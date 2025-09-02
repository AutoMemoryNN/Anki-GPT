export enum LLM_PROVIDERS_NAME {
    OPEN_AI = 'openai',
    CLAUDE = 'claude',
    GEMINI = 'gemini',
    LOCAL = 'local',
}

export type LlmModel = OPEN_AI_MODELS;

export enum OPEN_AI_MODELS {
    GPT_5 = 'gpt-5',
    GPT_4 = 'gpt-4',
    GPT_4_MINI = 'gpt-4o-mini',
}

export interface LlmMessage {
    content: string;
}

export interface LlmResponse {
    text: string;
}
