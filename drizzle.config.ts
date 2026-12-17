import { loadEnvConfig } from '@next/env';
import { defineConfig } from 'drizzle-kit';
loadEnvConfig(process.cwd());
const url=process.env.POSTGRES_URL_NON_POOLING||process.env.DATABASE_URL||process.env.POSTGRES_URL||process.env.POSTGRES_PRISMA_URL;
if(!url)throw new Error('Set DATABASE_URL or the POSTGRES_URL variables before running db:push.');
export default defineConfig({schema:'./lib/schema.ts',dialect:'postgresql',dbCredentials:{url}});
