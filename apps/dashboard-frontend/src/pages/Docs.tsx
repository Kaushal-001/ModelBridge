import { AppShell } from "@/components/AppShell";
import { Card, CardContent } from "@/components/ui/card";
import { Copy, Check, BookOpen, Terminal, Key, Code2, MessageSquare } from "lucide-react";
import { useState } from "react";

function CodeBlock({ code, label }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="relative group rounded-lg overflow-hidden border border-border">
      {label && (
        <div className="bg-muted/50 border-b border-border px-4 py-2 text-xs font-medium text-muted-foreground">
          {label}
        </div>
      )}
      <pre className="bg-background/80 text-foreground p-4 text-sm overflow-x-auto font-mono">
        <code>{code}</code>
      </pre>
      <button
        onClick={copy}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-muted hover:bg-accent text-muted-foreground hover:text-foreground rounded-md p-1.5"
        title="Copy to clipboard"
      >
        {copied ? (
          <Check className="size-3.5 text-emerald-400" />
        ) : (
          <Copy className="size-3.5" />
        )}
      </button>
    </div>
  );
}

const steps = [
  {
    icon: Terminal,
    title: "Installation",
    desc: "Install the ModelBridge SDK using Bun or npm.",
    blocks: [
      { code: "bun add modelbridge", label: "Bun" },
      { code: "npm install modelbridge", label: "npm" },
    ],
  },
  {
    icon: Key,
    title: "Get API Key",
    desc: "Generate your API key from the dashboard and use it to authenticate requests.",
    blocks: [
      {
        code: `const client = new ModelBridge({
  apiKey: "sk-or-v1-xxxxxxxxxxxxxxxx",
});`,
      },
    ],
  },
  {
    icon: Code2,
    title: "Basic Usage",
    desc: "Send messages to any supported model using the chat API.",
    blocks: [
      {
        code: `import { ModelBridge } from "modelbridge";

const client = new ModelBridge({
  apiKey: "sk-or-v1-xxxxxxxxxxxxxxxx",
});

const res = await client.chat({
  model: "google/gemini-3-flash-preview",
  messages: [
    {
      role: "user",
      content: "what did ant said to elephant? Give only one joke."
    }
  ],
});

console.log(res);`,
        label: "index.ts",
      },
    ],
  },
  {
    icon: Terminal,
    title: "Run Your Code",
    desc: "Execute your script using Bun.",
    blocks: [{ code: "bun run index.ts", label: "Terminal" }],
  },
  {
    icon: MessageSquare,
    title: "Example Response",
    desc: "The SDK returns the assistant's response as plain text:",
    blocks: [
      {
        code: `"An ant and an elephant were swimming in a river. The ant got out and yelled to the elephant,
"Come out of the water right now!"
The elephant climbed out and asked, "What's the matter?"
The ant replied, "I just wanted to see if you were wearing my swimming trunks!""`,
        label: "Output",
      },
    ],
  },
];

export function Docs() {
  return (
    <AppShell>
      <div>
        <div className="flex items-center gap-3 mb-1">
          <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <BookOpen className="size-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Documentation
            </h1>
            <p className="text-sm text-muted-foreground">
              Unified API to interact with multiple LLMs
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <Card
              key={i}
              className="border-border/50 bg-card/50"
            >
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-primary">
                      {i + 1}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-base font-semibold flex items-center gap-2">
                      {step.title}
                      <Icon className="size-4 text-muted-foreground" />
                    </h2>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </div>
                </div>

                <div className="space-y-3 pl-11">
                  {step.blocks.map((block, j) => (
                    <CodeBlock
                      key={j}
                      code={block.code}
                      label={"label" in block ? block.label : undefined}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
