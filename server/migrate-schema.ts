import { db } from "./db";
import { sql } from "drizzle-orm";

async function migrateSchema() {
  try {
    console.log("Starting schema migration...");
    
    // Add new columns to campaign_reports table
    const alterQueries = [
      // Top Email Clients
      sql`ALTER TABLE campaign_reports ADD COLUMN IF NOT EXISTS gmail_percentage INTEGER DEFAULT 0`,
      sql`ALTER TABLE campaign_reports ADD COLUMN IF NOT EXISTS outlook_percentage INTEGER DEFAULT 0`,
      sql`ALTER TABLE campaign_reports ADD COLUMN IF NOT EXISTS yahoo_percentage INTEGER DEFAULT 0`,
      sql`ALTER TABLE campaign_reports ADD COLUMN IF NOT EXISTS apple_mail_percentage INTEGER DEFAULT 0`,
      sql`ALTER TABLE campaign_reports ADD COLUMN IF NOT EXISTS other_clients_percentage INTEGER DEFAULT 0`,
      
      // Subscriber Activity
      sql`ALTER TABLE campaign_reports ADD COLUMN IF NOT EXISTS active_subscribers INTEGER DEFAULT 0`,
      sql`ALTER TABLE campaign_reports ADD COLUMN IF NOT EXISTS inactive_subscribers INTEGER DEFAULT 0`,
      sql`ALTER TABLE campaign_reports ADD COLUMN IF NOT EXISTS new_subscribers INTEGER DEFAULT 0`,
      
      // Location Data
      sql`ALTER TABLE campaign_reports ADD COLUMN IF NOT EXISTS us_percentage INTEGER DEFAULT 0`,
      sql`ALTER TABLE campaign_reports ADD COLUMN IF NOT EXISTS uk_percentage INTEGER DEFAULT 0`,
      sql`ALTER TABLE campaign_reports ADD COLUMN IF NOT EXISTS canada_percentage INTEGER DEFAULT 0`,
      sql`ALTER TABLE campaign_reports ADD COLUMN IF NOT EXISTS germany_percentage INTEGER DEFAULT 0`,
      sql`ALTER TABLE campaign_reports ADD COLUMN IF NOT EXISTS france_percentage INTEGER DEFAULT 0`,
      sql`ALTER TABLE campaign_reports ADD COLUMN IF NOT EXISTS other_countries_percentage INTEGER DEFAULT 0`,
      
      // Template Image
      sql`ALTER TABLE campaign_reports ADD COLUMN IF NOT EXISTS template_image_url TEXT`,
    ];
    
    // Create new tables
    const createTableQueries = [
      // Campaign Subscriber Activity table
      sql`CREATE TABLE IF NOT EXISTS campaign_subscriber_activity (
        id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
        campaign_id VARCHAR NOT NULL REFERENCES campaigns(id),
        subscriber_id VARCHAR NOT NULL REFERENCES subscribers(id),
        email TEXT NOT NULL,
        opens INTEGER DEFAULT 0,
        clicks INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )`,
      
      // Campaign Link Activity table
      sql`CREATE TABLE IF NOT EXISTS campaign_link_activity (
        id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
        campaign_id VARCHAR NOT NULL REFERENCES campaigns(id),
        link_url TEXT NOT NULL,
        link_label TEXT NOT NULL,
        unique_clicks INTEGER DEFAULT 0,
        total_clicks INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )`,
    ];
    
    for (const query of alterQueries) {
      await db.execute(query);
      console.log("Executed migration query");
    }
    
    for (const query of createTableQueries) {
      await db.execute(query);
      console.log("Executed table creation query");
    }
    
    console.log("Schema migration completed successfully!");
  } catch (error) {
    console.error("Migration failed:", error);
    throw error;
  }
}

// Run migration
migrateSchema()
  .then(() => {
    console.log("Migration completed");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Migration failed:", error);
    process.exit(1);
  });

export { migrateSchema };
