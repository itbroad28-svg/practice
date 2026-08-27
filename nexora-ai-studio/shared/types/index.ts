/**
 * Shared TypeScript types used by both `frontend` and `backend`.
 *
 * These are hand-written mirrors of the Prisma models relevant to Phase 1
 * (User, Website) plus the API envelope shape. They intentionally only
 * describe the wire/API shape (e.g. dates as ISO strings) rather than the
 * Prisma runtime types, since the frontend never imports Prisma directly.
 */

export type UserRole = "USER" | "ADMIN";

export interface User {
  id: string;
  email: string;
  name: string | null;
  role: UserRole;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export type WebsiteStatus = "ACTIVE" | "PAUSED" | "ARCHIVED";

export interface Website {
  id: string;
  userId: string;
  name: string;
  domain: string;
  niche: string | null;
  language: string | null;
  country: string | null;
  sitemapUrl: string | null;
  status: WebsiteStatus;
  createdAt: string;
  updatedAt: string;
}

/** Standard success envelope. `data` is generic over the payload type. */
export interface ApiSuccessResponse<T = unknown> {
  success: true;
  data: T;
  message?: string;
}

/** Standard error envelope. */
export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export type ApiResponse<T = unknown> = ApiSuccessResponse<T> | ApiErrorResponse;

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedData<T> {
  items: T[];
  pagination: PaginationMeta;
}

export interface AuthTokens {
  accessToken: string;
  /** Refresh token is delivered via httpOnly cookie, not in the JSON body. */
  expiresIn: number;
}

export interface AuthSession {
  user: User;
  tokens: AuthTokens;
}
