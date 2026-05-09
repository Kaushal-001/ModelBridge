import { Messages } from "../types";

export type LlmResponse = {
    completions: {
        choices: {
            message: {
                content: string
            }   
        }[]
    },
    inputTokensConsumed: number,
    outputTokensConsumed: number
}

export class BaseLlm {
    static async chat(model: string, messages: Messages): Promise<LlmResponse> {
        throw new Error("Not implemented chat function")
    }
    static async *chatStream(model: string, messages: Messages): AsyncGenerator<string, LlmResponse, unknown> {
        throw new Error("Streaming chat not implemented");
    }
}