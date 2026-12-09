// src/lib/prisma.ts
// Singleton Prisma 6 client — safe across Next.js hot-reloads and production module re-evaluations.
// Uses globalThis to preserve a single connection pool per Node process.

import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  });

globalForPrisma.prisma = prisma;

export default prisma;
