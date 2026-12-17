import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';
const connectionString = [process.env.DATABASE_URL, process.env.POSTGRES_URL, process.env.POSTGRES_PRISMA_URL, process.env.POSTGRES_URL_NON_POOLING].find((value) => Boolean(value?.trim()));
const connection = connectionString ? postgres(connectionString, { prepare: false, max: 1 }) : null;
export const db = connection ? drizzle(connection, { schema }) : null;
