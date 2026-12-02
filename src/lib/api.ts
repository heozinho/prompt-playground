export type ExecutionResult = {
  output: string;
  model: string;
  error?: string;
};

const TEXT_PROVIDERS: Record<string, { baseUrl: string; model: string }> = {
  openai: {
    baseUrl: "https://api.openai.com/v1/chat/completions",
    model: "gpt-4o-mini",
  },
  groq: {
    baseUrl: "https://api.groq.com/openai/v1/chat/completions",
    model: "llama3-8b-8192",
  },
  openrouter: {
    baseUrl: "https://openrouter.ai/api/v1/chat/completions",
    model: "meta-llama/llama-3-8b-instruct:free",
  },
};

export const TEXT_PROVIDER_IDS = Object.keys(TEXT_PROVIDERS);

export function providerNeedsKey(provider: string): boolean {
  return provider !== "pollinations";
}

export function defaultModelFor(provider: string): string {
  if (provider === "pollinations") return "flux";
  return TEXT_PROVIDERS[provider]?.model ?? "";
}

export async function executeCompletion(
  prompt: string,
  provider: string,
  apiKey: string,
  forceModel?: string
): Promise<ExecutionResult> {
  const config = TEXT_PROVIDERS[provider];
  if (!config) {
    return {
      error: "Choose OpenAI, Groq, or OpenRouter and add your API key.",
      output: "",
      model: "",
    };
  }

  const key = apiKey.trim();
  if (!key) {
    return {
      error: "Add an API key for this provider. Your key stays in this browser and is sent only to that provider.",
      output: "",
      model: "",
    };
  }

  const modelToUse = forceModel || config.model;

  try {
    const res = await fetch(config.baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: modelToUse,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const payload = await res.json();
    if (!res.ok) {
      const message =
        typeof payload?.error?.message === "string"
          ? payload.error.message
          : "API request failed";
      throw new Error(message);
    }

    const content = payload?.choices?.[0]?.message?.content;
    if (typeof content !== "string" || !content) {
      throw new Error("Provider returned an empty response");
    }

    return { output: content, model: modelToUse };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "API request failed";
    return { error: message, output: "", model: modelToUse };
  }
}
