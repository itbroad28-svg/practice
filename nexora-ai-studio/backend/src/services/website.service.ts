import { websiteRepository } from "../repositories/website.repository";
import { ApiError } from "../utils/ApiError";
import { DEFAULT_PAGE_SIZE } from "@shared/constants";
import type { CreateWebsiteInput, UpdateWebsiteInput, PaginationQuery } from "@shared/schemas";
import type { WebsiteStatus } from "@prisma/client";

function toPublicWebsite(website: {
  id: string;
  userId: string;
  name: string;
  domain: string;
  niche: string | null;
  language: string | null;
  country: string | null;
  sitemapUrl: string | null;
  status: WebsiteStatus;
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    id: website.id,
    userId: website.userId,
    name: website.name,
    domain: website.domain,
    niche: website.niche,
    language: website.language,
    country: website.country,
    sitemapUrl: website.sitemapUrl,
    status: website.status,
    createdAt: website.createdAt.toISOString(),
    updatedAt: website.updatedAt.toISOString(),
  };
}

/** Loads a website and verifies ownership. Throws 404 (never 403) if not owned, to avoid leaking existence. */
async function getOwnedWebsiteOrThrow(id: string, userId: string) {
  const website = await websiteRepository.findById(id);
  if (!website || website.userId !== userId) {
    throw ApiError.notFound("Website not found");
  }
  return website;
}

export const websiteService = {
  async list(userId: string, query: PaginationQuery) {
    const page = query.page ?? 1;
    const limit = query.limit ?? DEFAULT_PAGE_SIZE;

    const { items, total } = await websiteRepository.list({
      userId,
      page,
      limit,
      search: query.search,
      status: query.status,
    });

    return {
      items: items.map(toPublicWebsite),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    };
  },

  async getById(id: string, userId: string) {
    const website = await getOwnedWebsiteOrThrow(id, userId);
    return toPublicWebsite(website);
  },

  async create(userId: string, input: CreateWebsiteInput) {
    const website = await websiteRepository.create({
      name: input.name,
      domain: input.domain,
      niche: input.niche || null,
      language: input.language || null,
      country: input.country || null,
      sitemapUrl: input.sitemapUrl || null,
      user: { connect: { id: userId } },
    });
    return toPublicWebsite(website);
  },

  async update(id: string, userId: string, input: UpdateWebsiteInput) {
    await getOwnedWebsiteOrThrow(id, userId);

    const website = await websiteRepository.update(id, {
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.domain !== undefined ? { domain: input.domain } : {}),
      ...(input.niche !== undefined ? { niche: input.niche || null } : {}),
      ...(input.language !== undefined ? { language: input.language || null } : {}),
      ...(input.country !== undefined ? { country: input.country || null } : {}),
      ...(input.sitemapUrl !== undefined ? { sitemapUrl: input.sitemapUrl || null } : {}),
      ...(input.status !== undefined ? { status: input.status } : {}),
    });

    return toPublicWebsite(website);
  },

  async remove(id: string, userId: string): Promise<void> {
    await getOwnedWebsiteOrThrow(id, userId);
    await websiteRepository.delete(id);
  },
};
