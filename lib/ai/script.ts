import type { Product, VideoScript } from "@/lib/db/types";

function templateScript(product: Product): VideoScript {
  const benefit = product.specs[0]?.value ? `${product.specs[0].label}: ${product.specs[0].value}` : product.description;
  const price = product.price.toLocaleString("en-US");

  const hook = `Kya aap abhi tak "${product.name}" try nahi kiya?`;
  const urdu =
    `${hook} Ye hai ${product.name} — ${product.description} ` +
    `${benefit}. Sirf PKR ${price} mein, poore Pakistan mein Cash on Delivery ke sath ghar baithe order karein. ` +
    `Stock mehdood hai, abhi Buy Now par click karein!`;
  const english =
    `Meet the ${product.name}. ${product.description} Featuring ${benefit.toLowerCase()}, yours today for just PKR ${price} ` +
    `with fast Cash on Delivery anywhere in Pakistan. Limited stock — tap Buy Now before it's gone!`;

  return { hook, english, urdu, cta: "Abhi Buy Now par click karein — Cash on Delivery!" };
}

interface AnthropicScriptResponse {
  hook: string;
  english: string;
  urdu: string;
  cta: string;
}

async function generateWithClaude(product: Product): Promise<VideoScript | null> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return null;

  const prompt = `Write a short (under 60 words per language) bilingual TikTok/Reels ad script for this e-commerce product.
Return ONLY minified JSON with keys "hook", "english", "urdu" (Roman Urdu, Latin script), and "cta" (Roman Urdu call to action).

Product: ${product.name}
Price: PKR ${product.price}
Description: ${product.description}
Key spec: ${product.specs[0]?.label ?? ""} ${product.specs[0]?.value ?? ""}`;

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-5",
        max_tokens: 400,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const text: string = data?.content?.[0]?.text ?? "";
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) return null;
    const parsed = JSON.parse(match[0]) as AnthropicScriptResponse;
    if (!parsed.hook || !parsed.english || !parsed.urdu) return null;
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Generates a bilingual (Urdu + English) ad script for a product.
 * Uses the Claude API when `ANTHROPIC_API_KEY` is configured, otherwise falls
 * back to a deterministic template so the feature works with zero setup.
 */
export async function generateScript(product: Product): Promise<VideoScript> {
  const aiScript = await generateWithClaude(product);
  return aiScript ?? templateScript(product);
}
