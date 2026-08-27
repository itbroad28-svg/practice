/**
 * Frontend-local type re-exports. Cross-cutting types (User, Website,
 * ApiResponse, etc.) live in `@shared/types` so both frontend and backend
 * stay in sync; this file re-exports them for convenient `@/types` imports
 * and is the place to add frontend-only view types as Phase 1+ grows.
 */
export * from "@shared/types";
