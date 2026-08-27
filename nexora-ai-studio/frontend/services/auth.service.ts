import { apiFetch, setAccessToken } from "@/lib/api-client";
import type { AuthSession, User } from "@shared/types";
import type {
  LoginInput,
  RegisterInput,
  ForgotPasswordInput,
  ResetPasswordInput,
} from "@shared/schemas";

export const authApi = {
  async register(input: RegisterInput): Promise<AuthSession> {
    const data = await apiFetch<AuthSession>("/api/auth/register", {
      method: "POST",
      body: input,
      skipAuthRetry: true,
    });
    setAccessToken(data.tokens.accessToken);
    return data;
  },

  async login(input: LoginInput): Promise<AuthSession> {
    const data = await apiFetch<AuthSession>("/api/auth/login", {
      method: "POST",
      body: input,
      skipAuthRetry: true,
    });
    setAccessToken(data.tokens.accessToken);
    return data;
  },

  async logout(): Promise<void> {
    await apiFetch<null>("/api/auth/logout", { method: "POST", skipAuthRetry: true });
    setAccessToken(null);
  },

  async me(): Promise<User> {
    const data = await apiFetch<{ user: User }>("/api/auth/me");
    return data.user;
  },

  async forgotPassword(input: ForgotPasswordInput): Promise<void> {
    await apiFetch<null>("/api/auth/forgot-password", {
      method: "POST",
      body: input,
      skipAuthRetry: true,
    });
  },

  async resetPassword(input: ResetPasswordInput): Promise<void> {
    await apiFetch<null>("/api/auth/reset-password", {
      method: "POST",
      body: input,
      skipAuthRetry: true,
    });
  },
};
