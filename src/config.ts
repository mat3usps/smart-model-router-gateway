console.assert(process.env.OPENROUTER_API_KEY, "OPENROUTER_API_KEY is not set in env variables")

export type ModelConfig = {
    apiKey: string;
    httpReferer: string;
    xTitle: string;
    port: 3000
    models: string[];
    temperature: number;
    maxTokens: number;
    systemPrompt: string;

    provider: {
        sort: {
            by: string,
            partition: string,
        }
    }
}

export const config: ModelConfig = {
    apiKey: process.env.OPENROUTER_API_KEY!,
    httpReferer: 'http://pos-ia.com',
    xTitle: 'SmartModelRouterGateway',
    port: 3000,
    models: [
        // top 4 em preco
        'recursive/flint-v1.0:free',

        // top 10 em throughput
        'openai/gpt-oss-safeguard-20b',
    ],
    temperature: 0.2,
    maxTokens: 50,
    systemPrompt: "You are a helpful assistant.",
    provider: {
        sort: {
            by: "price",
            // by: "throughput",
            partition: "none"
        }
    }
}