import { ModelBridge } from "modelbridge";

const client = new ModelBridge({
  apiKey: "sk-or-v1-k4Rx31D7Dttfnk22qHw7",
});

const res = await client.chat({
  model: 'google/gemini-3-flash-preview',
  messages: [
    { role: "user", content: "what did ant said to elephant? Give only one joke." }
  ],
});

console.log(res);

