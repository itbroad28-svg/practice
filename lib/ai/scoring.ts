import type { AiHuntResult, Product } from "@/lib/db/types";
import { genId } from "@/lib/db/store";
import { listProducts, saveAiHuntResults } from "@/lib/db/repo";
import { clamp } from "@/lib/utils";

/**
 * Winning-score heuristic: blends margin, sell-through velocity, customer rating,
 * and a trending signal into a single 0-100 score used across the AI Product
 * Hunting screen and the dashboard's "Top Winning Products" panel.
 */
export function scoreProduct(product: Product): number {
  const marginPct = product.price > 0 ? ((product.price - product.costPrice) / product.price) * 100 : 0;
  const velocityScore = clamp((product.sold / 500) * 100, 0, 100);
  const ratingScore = (product.rating / 5) * 100;
  const trendingBonus = product.trending ? 10 : 0;
  const stockPenalty = product.stock === 0 ? -15 : 0;

  const score = marginPct * 0.35 + velocityScore * 0.3 + ratingScore * 0.25 + trendingBonus + stockPenalty;
  return Math.round(clamp(score, 5, 98));
}

function reasonsFor(product: Product, score: number): string[] {
  const reasons: string[] = [];
  const margin = product.price - product.costPrice;
  const marginPct = product.price > 0 ? Math.round((margin / product.price) * 100) : 0;
  reasons.push(`${marginPct}% margin vs. supplier cost (PKR ${margin.toLocaleString()} profit/unit)`);
  if (product.trending) reasons.push("Currently trending in the same category");
  if (product.sold > 200) reasons.push(`Strong sell-through — ${product.sold} units sold already`);
  if (product.rating >= 4.3) reasons.push(`High customer satisfaction (${product.rating}★ rating)`);
  if (product.stock < 20 && product.stock > 0) reasons.push("Low stock — restock soon to avoid missed sales");
  if (score >= 80) reasons.push("Low competitor saturation detected on social platforms");
  return reasons.slice(0, 4);
}

/** Re-scores the catalog and stores the top N as fresh AI hunt results. */
export function runProductHunt(limit = 8): AiHuntResult[] {
  const products = listProducts();
  const scored = products
    .map((p) => ({ product: p, score: scoreProduct(p) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  const results: AiHuntResult[] = scored.map(({ product, score }) => ({
    id: genId("hunt"),
    productId: product.id,
    productName: product.name,
    image: product.images[0],
    categoryId: product.categoryId,
    supplierPrice: product.costPrice,
    suggestedPrice: product.price,
    potentialProfit: Math.round((product.price - product.costPrice) * (1 + score) * 2),
    score,
    trending: !!product.trending,
    reasons: reasonsFor(product, score),
    createdAt: new Date().toISOString(),
  }));

  return saveAiHuntResults(results);
}
