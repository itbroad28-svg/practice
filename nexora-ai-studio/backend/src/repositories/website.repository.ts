import { prisma } from "../config/prisma";
import type { Prisma, WebsiteStatus } from "@prisma/client";

export interface ListWebsitesParams {
  userId: string;
  page: number;
  limit: number;
  search?: string;
  status?: WebsiteStatus;
}

export const websiteRepository = {
  async list({ userId, page, limit, search, status }: ListWebsitesParams) {
    const where: Prisma.WebsiteWhereInput = {
      userId,
      ...(status ? { status } : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" } },
              { domain: { contains: search, mode: "insensitive" } },
            ],
          }
        : {}),
    };

    const [items, total] = await Promise.all([
      prisma.website.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.website.count({ where }),
    ]);

    return { items, total };
  },

  findById(id: string) {
    return prisma.website.findUnique({ where: { id } });
  },

  create(data: Prisma.WebsiteCreateInput) {
    return prisma.website.create({ data });
  },

  update(id: string, data: Prisma.WebsiteUpdateInput) {
    return prisma.website.update({ where: { id }, data });
  },

  delete(id: string) {
    return prisma.website.delete({ where: { id } });
  },

  countForUser(userId: string) {
    return prisma.website.count({ where: { userId } });
  },
};
