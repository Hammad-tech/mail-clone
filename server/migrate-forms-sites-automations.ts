import { db } from "./db";
import { forms, sites, automations } from "@shared/schema";

async function migrateFormsSitesAutomations() {
  try {
    console.log("🔄 Starting migration for forms, sites, and automations tables...");

    // Create forms table
    console.log("📝 Creating forms table...");
    await db.execute(`
      CREATE TABLE IF NOT EXISTS forms (
        id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
        title TEXT NOT NULL,
        image TEXT,
        created TIMESTAMP DEFAULT NOW(),
        last_registration TIMESTAMP,
        subscribers INTEGER DEFAULT 0,
        pop_ups INTEGER DEFAULT 0,
        conversion DECIMAL(5,2) DEFAULT 0.00,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);

    // Create sites table
    console.log("🌐 Creating sites table...");
    await db.execute(`
      CREATE TABLE IF NOT EXISTS sites (
        id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
        title TEXT NOT NULL,
        image TEXT,
        created TIMESTAMP DEFAULT NOW(),
        last_registration TIMESTAMP,
        subscribed INTEGER DEFAULT 0,
        views INTEGER DEFAULT 0,
        conversion DECIMAL(5,2) DEFAULT 0.00,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);

    // Create automations table
    console.log("⚡ Creating automations table...");
    await db.execute(`
      CREATE TABLE IF NOT EXISTS automations (
        id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
        title TEXT NOT NULL,
        image TEXT,
        created TIMESTAMP DEFAULT NOW(),
        sent INTEGER DEFAULT 0,
        opened INTEGER DEFAULT 0,
        clicked INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);

    console.log("✅ Migration completed successfully!");
    console.log("📊 Tables created:");
    console.log("   - forms");
    console.log("   - sites");
    console.log("   - automations");

  } catch (error) {
    console.error("❌ Migration failed:", error);
    process.exit(1);
  }
}

// Always run the migration
console.log("🚀 Starting migration script...");
migrateFormsSitesAutomations()
  .then(() => {
    console.log("🎉 Migration script completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 Migration script failed:", error);
    process.exit(1);
  });
