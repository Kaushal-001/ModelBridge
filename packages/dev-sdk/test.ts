import { ModelBridge } from "./index";

const client = new ModelBridge({
  apiKey: "sk-or-v1-k4Rx31D7Dttfnk22qHw7",
});

async function main() {
  const res = await client.chat({
    model: "google/gemini-3-flash-preview",
    messages: [
      { role: "user", content: "What are you?" }
    ],
  });

  console.log("Response:", res);
}

main();