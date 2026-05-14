import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'
import { loadEnvConfig } from '@next/env'

// Load env vars
loadEnvConfig(process.cwd())

// Parse DATABASE_URL safely
const dbUrl = process.env.DATABASE_URL!
const url = new URL(dbUrl)
const database = url.pathname.slice(1)
const user = url.username || 'hichem'
const host = url.hostname
const port = url.port || '5432'

// Create pg.Pool with explicit params
const pool = new pg.Pool({ user, host, port: parseInt(port), database })
const adapter = new PrismaPg(pool)

// Singleton PrismaClient
const globalForPrisma = global as unknown as { prisma: PrismaClient }
export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter })

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
