import bcrypt from "bcryptjs";
import { userRepository } from "../repositories/user.repository";
import { sessionRepository } from "../repositories/session.repository";
import { ApiError } from "../utils/ApiError";
import {
  hashToken,
  randomToken,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../utils/tokens";
import { sendPasswordResetEmail, sendVerificationEmail } from "../utils/mailer";
import { env } from "../config/env";
import type { RegisterInput, LoginInput, ResetPasswordInput } from "@shared/schemas";

const BCRYPT_ROUNDS = 12;
const PASSWORD_RESET_TTL_MS = 60 * 60 * 1000; // 1 hour

function toPublicUser(user: {
  id: string;
  email: string;
  name: string | null;
  role: string;
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    emailVerified: user.emailVerified,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  };
}

async function issueTokens(
  user: { id: string; email: string; role: "USER" | "ADMIN" },
  meta: { userAgent?: string | null; ipAddress?: string | null }
) {
  const accessToken = signAccessToken({ sub: user.id, email: user.email, role: user.role });
  const refreshToken = signRefreshToken(user.id);

  await sessionRepository.create({
    userId: user.id,
    hashedRefreshToken: hashToken(refreshToken),
    expiresAt: new Date(Date.now() + env.JWT_REFRESH_EXPIRES_IN_MS),
    userAgent: meta.userAgent,
    ipAddress: meta.ipAddress,
  });

  return { accessToken, refreshToken };
}

export const authService = {
  async register(input: RegisterInput, meta: { userAgent?: string | null; ipAddress?: string | null }) {
    const existing = await userRepository.findByEmail(input.email);
    if (existing) {
      throw ApiError.conflict("An account with this email already exists");
    }

    const passwordHash = await bcrypt.hash(input.password, BCRYPT_ROUNDS);
    const emailVerificationToken = randomToken();

    const user = await userRepository.create({
      email: input.email,
      password: passwordHash,
      name: input.name,
      emailVerificationToken,
    });

    await sendVerificationEmail(user.email, emailVerificationToken);

    const tokens = await issueTokens(user, meta);
    return { user: toPublicUser(user), tokens };
  },

  async login(input: LoginInput, meta: { userAgent?: string | null; ipAddress?: string | null }) {
    const user = await userRepository.findByEmail(input.email);
    if (!user) {
      throw ApiError.invalidCredentials();
    }

    const valid = await bcrypt.compare(input.password, user.password);
    if (!valid) {
      throw ApiError.invalidCredentials();
    }

    const tokens = await issueTokens(user, meta);
    return { user: toPublicUser(user), tokens };
  },

  async logout(refreshToken: string): Promise<void> {
    const session = await sessionRepository.findByHashedToken(hashToken(refreshToken));
    if (session && !session.revoked) {
      await sessionRepository.revoke(session.id);
    }
  },

  async refresh(refreshToken: string, meta: { userAgent?: string | null; ipAddress?: string | null }) {
    let decoded: { sub: string };
    try {
      decoded = verifyRefreshToken(refreshToken);
    } catch {
      throw ApiError.unauthorized("Invalid or expired refresh token");
    }

    const session = await sessionRepository.findByHashedToken(hashToken(refreshToken));
    if (!session || session.revoked || session.expiresAt < new Date()) {
      throw ApiError.unauthorized("Session expired or revoked, please log in again");
    }

    const user = await userRepository.findById(decoded.sub);
    if (!user) {
      throw ApiError.unauthorized("User no longer exists");
    }

    // Rotate: revoke the old session, issue a new one.
    await sessionRepository.revoke(session.id);
    const tokens = await issueTokens(user, meta);

    return { user: toPublicUser(user), tokens };
  },

  async forgotPassword(email: string): Promise<void> {
    const user = await userRepository.findByEmail(email);
    // Do not reveal whether the email exists.
    if (!user) return;

    const passwordResetToken = randomToken();
    await userRepository.update(user.id, {
      passwordResetToken,
      passwordResetExpires: new Date(Date.now() + PASSWORD_RESET_TTL_MS),
    });

    await sendPasswordResetEmail(user.email, passwordResetToken);
  },

  async resetPassword(input: ResetPasswordInput): Promise<void> {
    const user = await userRepository.findByPasswordResetToken(input.token);
    if (!user) {
      throw ApiError.badRequest("Invalid or expired reset token");
    }

    const passwordHash = await bcrypt.hash(input.password, BCRYPT_ROUNDS);
    await userRepository.update(user.id, {
      password: passwordHash,
      passwordResetToken: null,
      passwordResetExpires: null,
    });

    // Invalidate all existing sessions after a password reset.
    await sessionRepository.revokeAllForUser(user.id);
  },

  async verifyEmail(token: string): Promise<void> {
    const user = await userRepository.findByEmailVerificationToken(token);
    if (!user) {
      throw ApiError.badRequest("Invalid or expired verification token");
    }

    await userRepository.update(user.id, {
      emailVerified: true,
      emailVerificationToken: null,
    });
  },

  toPublicUser,
};
