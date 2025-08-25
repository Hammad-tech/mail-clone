import { db } from "./db";
import { sql } from "drizzle-orm";

async function migrateSubscribersAddFields() {
  try {
    console.log("Adding missing fields to subscribers table...");

    // Add sent column
    await db.execute(sql`
      ALTER TABLE subscribers 
      ADD COLUMN IF NOT EXISTS sent INTEGER DEFAULT 0
    `);

    // Add opens column
    await db.execute(sql`
      ALTER TABLE subscribers 
      ADD COLUMN IF NOT EXISTS opens INTEGER DEFAULT 0
    `);

    // Add clicks column
    await db.execute(sql`
      ALTER TABLE subscribers 
      ADD COLUMN IF NOT EXISTS clicks INTEGER DEFAULT 0
    `);

    // Add location column
    await db.execute(sql`
      ALTER TABLE subscribers 
      ADD COLUMN IF NOT EXISTS location TEXT
    `);

    console.log("✅ Successfully added missing fields to subscribers table");
  } catch (error) {
    console.error("❌ Error adding fields to subscribers table:", error);
  } finally {
    await db.end();
  }
}

// Run the migration
migrateSubscribersAddFields();
