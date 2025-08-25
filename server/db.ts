import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from "@shared/schema";

if (!process.env.DATABASE_URL) {
  console.error("❌ DATABASE_URL not set!");
  console.error("📝 You need to set up a PostgreSQL database. Here are your options:");
  console.error("");
  console.error("   Option 1 - Cloud Database (Recommended):");
  console.error("   • Sign up for Neon (https://neon.tech) - Free PostgreSQL");
  console.error("   • Sign up for Supabase (https://supabase.com) - Free tier available");
  console.error("   • Get your connection string and add it to your .env file");
  console.error("");
  console.error("   Option 2 - Local PostgreSQL:");
  console.error("   • Install PostgreSQL locally");
  console.error("   • Create a database named 'mailclone'");
  console.error("   • Use: DATABASE_URL=postgresql://postgres:password@localhost:5432/mailclone");
  console.error("");
  console.error("   Option 3 - For quick testing (not recommended for production):");
  console.error("   • You can use a simple connection string for testing");
  console.error("");
  console.error("🔧 Your .env file should contain:");
  console.error("   DATABASE_URL=postgresql://username:password@host:port/database");
  console.error("");

  throw new Error(
    "DATABASE_URL must be set. Please set up a PostgreSQL database and add the connection string to your .env file.",
  );
}

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
export const db = drizzle({ client: pool, schema });