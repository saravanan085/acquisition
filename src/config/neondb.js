import { neon } from '@neondatabase/serverless'
import { drizzle } from 'drizzle-orm/neon-http'
import 'dotenv/config.js'

const sql = neon(process.env.NEON_DATABASE_URL)
export const db = drizzle({ client: sql })
