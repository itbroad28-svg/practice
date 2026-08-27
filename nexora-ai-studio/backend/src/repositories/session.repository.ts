import { prisma } from "../config/prisma";

export const sessionRepository = {
  create(params: {
    userId: string;
    hashedRefreshToken: string;
    expiresAt: Date;
    userAgent?: string | null;
    ipAddress?: string | null;
  }) {
    return prisma.session.create({
      data: {
        userId: params.userId,
        refreshToken: params.hashedRefreshToken,
        expiresAt: params.expiresAt,
        userAgent: params.userAgent ?? null,
        ipAddress: params.ipAddress ?? null,
      },
    });
  },

  findByHashedToken(hashedRefreshToken: string) {
    return prisma.session.findUnique({ where: { refreshToken: hashedRefreshToken } });
  },

  revoke(id: string) {
    return prisma.session.update({ where: { id }, data: { revoked: true } });
  },

  revokeAllForUser(userId: string) {
    return prisma.session.updateMany({ where: { userId }, data: { revoked: true } });
  },
};
