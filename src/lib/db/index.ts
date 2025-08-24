import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import * as schema from './schema';

const databaseUrl = process.env.DATABASE_URL;
const isValidUrl = databaseUrl && databaseUrl !== 'your_neon_database_url_here' && databaseUrl.startsWith('postgresql://');

let db: any;

if (isValidUrl) {
  const sql = neon(databaseUrl!);
  db = drizzle(sql, { schema });
} else {
  console.warn('No valid DATABASE_URL found, using mock data for development');
  db = null;
}

export { db };
