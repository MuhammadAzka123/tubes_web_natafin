import 'dotenv/config'
import { defineConfig } from 'prisma/config'

const databaseUrl =
  process.env.DIRECT_URL ?? process.env.DATABASE_URL

if (!databaseUrl) {
  throw new Error(
    'DIRECT_URL atau DATABASE_URL harus tersedia untuk Prisma CLI',
  )
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: databaseUrl,
  },
})