import { GoogleGenAI } from "@google/genai";
import { Messages } from "../types";
import { BaseLlm, LlmResponse } from "./Base";

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY
});

export class Gemini_Stream extends BaseLlm{
    static async *chatStream(model: string, messages: Messages): AsyncGenerator<string, LlmResponse,unknown> {

        const response = await ai.models.generateContentStream({
            model: model,
            contents: messages.map(message => ({
                role: message.role,
                parts:[{text: message.content}]
            }))
        });
        let fullContent = ""
        for await( const chunk of response){
            const chunkText = chunk.text || "";
            fullContent += chunkText;
            yield chunkText
        }

        const finalMetaData = (response as any).usageMetadata;

        return {
            inputTokensConsumed: finalMetaData?.promptTokenCount || 0,
            outputTokensConsumed: finalMetaData?.candidatesTokenCount || 0,
            completions: {
                choices: [{
                    message: {
                        content: fullContent
                    }
                }]
            }
        }
    }
}