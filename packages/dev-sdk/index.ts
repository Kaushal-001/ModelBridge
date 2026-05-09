type Message = {
    role: "user" | "assistant" ;
    content: string;
};

type ChatOptions = {
    model?: string;
    messages: Message[]
}

type ChatResponse = {
    completions: {
      choices: {
        message: {
          content: string;
        };
      }[];
    };
  };

export class ModelBridge {
    private apiKey: string;
    private baseURL: string;
    

    constructor(config: {apiKey: string, baseURL? : string}){
        if(!config.apiKey){
            throw new Error('API key is required');
        }

        this.apiKey = config.apiKey
        this.baseURL = config.baseURL || "http://localhost:4000/api/v1"
    }

    async chat(options: ChatOptions){
        const res = await fetch(`${this.baseURL}/chat/completions`,{
            method: "POST",
            headers:{
                "Content-Type": "application/json",
                "Authorization": `Bearer ${this.apiKey}`, 
            },
            body: JSON.stringify({
                model: options.model,
                messages: options.messages
            })
        });

        if(!res.ok){
            const error = await res.text();
            throw new Error(`API Error: ${error}`);
        }

        const data = (await res.json()) as ChatResponse;

        if (!data.completions?.choices?.length) {
            throw new Error("Invalid API response");
        }

        return data.completions.choices[0]?.message.content;
    }
}