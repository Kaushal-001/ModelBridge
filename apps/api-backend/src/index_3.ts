import { Elysia, t } from "elysia";
import { bearer } from "@elysiajs/bearer";
import { Conversation } from "./types";
import { Gemini } from "./llms/Gemini";
import { OpenAi } from "./llms/OpenAi";
import { Claude } from "./llms/Claude";
import { prisma } from "db";
import { LlmResponse } from "./llms/Base";
import { Gemini_Stream } from "./llms/Gemini_stream";

const LLM_HANDLERS: Record<string, any> = {
  google: Gemini_Stream,
  openai: OpenAi,
  anthropic: Claude,
  claude: Claude
}

const app = new Elysia()
  .use(bearer())
  .post('/api/v1/chat/completions', async ({ bearer: apiKey, body, status }) => {
    const model = body.model
    const [companyName, providerModelName] = model.split("/");

    const apiKeyDB = await prisma.apiKey.findFirst({
      where: {
        apiKey,
        disabled: false,
        deleted: false
      },
      select: {
        id: true,
        user: true,
      }
    })

    if (!apiKeyDB) {
      return status(403, {
        message: 'Invalid api key',
      })
    }

    if (apiKeyDB?.user.credits <= 0) {
      return status(403, {
        message: 'Credits insufficient',
      })
    }

    const modelDB = await prisma.model.findFirst({
      where: {
        slug: model
      }
    })

    if (!modelDB) {
      return status(403, {
        message: 'we dont support this model',
      })
    }

    const providers = await prisma.modelProviderMapping.findMany({
      where: {
        modelId: modelDB.id,
        disabled: false,
        provider:{
          disabled:false,
          deleted: false
        }
      },
      include: {
        provider: true
      }
    })

    if(providers.length === 0){
      return status(503, {message: 'No active providers found for this model'})
    }

    console.log(providers)
    const provider = providers[Math.floor((Math.random() * providers.length))]

    const Driver = LLM_HANDLERS[companyName];

    console.log(provider.provider)

    let response: LlmResponse | null = null

    let fullAiOuput = ""
    
    try {
      const generator = await Driver.chatStream(provider.providerModelName, body.messages);

      while(true){
        const {value, done} = await generator.next()

        if(done){
          response = value;
          break
        }
        fullAiOuput += value 
      }
    }
    catch(e){
      console.error("LLM CALL ERROR:", e);
      return status(500, {message: 'LLM Provider failed to response'})
    }

    if(!response){
      return status(403, {message: 'Provider returned an empty response'});
    }

    const userInput = body.messages.length > 0 ? body.messages[body.messages.length - 1].content : "No input provided";
    const aiOutput = response.completions.choices[0].message.content;

    const creditUsed = (response.inputTokensConsumed * provider.inputTokenCost + response.outputTokensConsumed * provider.outputTokenCost) / 10

    console.log(aiOutput)

    const finalUserId = apiKeyDB.user.id
    const targetApiKeyId = apiKeyDB.id



    await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: {
          id: Number(finalUserId),
        },
        data: {
          credits: {
            decrement: creditUsed
          }
        }
      }),
        await tx.apiKey.update({
          where: {
            id: targetApiKeyId
          },
          data: {
            creditConsumed: {
              increment: creditUsed
            }
          }
        }),
        await tx.conversation.create({
          data: {
            userId: finalUserId,
            apiKeyId: targetApiKeyId, 
            modelProviderMappingId: provider.id,
            input: userInput,
            output: aiOutput,
            inputTokenCount: response.inputTokensConsumed,
            outputTokenCount: response.outputTokensConsumed,
          }
        });
    }, {
      timeout: 5000
    })
    console.log(creditUsed)

    return response

  }, {
    body: Conversation
  })
  .listen(4000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);