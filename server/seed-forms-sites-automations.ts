import { db } from "./db";
import { forms, sites, automations } from "@shared/schema";

async function seedFormsSitesAutomations() {
  try {
    console.log("🌱 Starting to seed forms, sites, and automations...");

    // Clear existing data
    console.log("🧹 Clearing existing data...");
    await db.delete(forms);
    await db.delete(sites);
    await db.delete(automations);

    // Seed forms
    console.log("📝 Seeding forms...");
    const formsData = [
      {
        title: "Newsletter Signup Form",
        image: "",
        created: new Date("2025-01-15"),
        lastRegistration: new Date("2025-01-20"),
        subscribers: 1250,
        popUps: 89,
        conversion: "15.4"
      },
      {
        title: "Exit Intent Popup",
        image: "",
        created: new Date("2025-01-10"),
        lastRegistration: new Date("2025-01-19"),
        subscribers: 567,
        popUps: 156,
        conversion: "9.0"
      },
      {
        title: "Contact Form",
        image: "",
        created: new Date("2025-01-05"),
        lastRegistration: new Date("2025-01-18"),
        subscribers: 234,
        popUps: 45,
        conversion: "5.2"
      }
    ];

    for (const formData of formsData) {
      await db.insert(forms).values(formData);
    }
    console.log(`✅ Created ${formsData.length} forms`);

    // Seed sites
    console.log("🌐 Seeding sites...");
    const sitesData = [
      {
        title: "Main Landing Page",
        image: "",
        created: new Date("2025-01-15"),
        lastRegistration: new Date("2025-01-20"),
        subscribed: 890,
        views: 12500,
        conversion: "7.1"
      },
      {
        title: "Product Showcase",
        image: "",
        created: new Date("2025-01-10"),
        lastRegistration: new Date("2025-01-19"),
        subscribed: 567,
        views: 8900,
        conversion: "6.4"
      },
      {
        title: "About Us Page",
        image: "",
        created: new Date("2025-01-05"),
        lastRegistration: new Date("2025-01-18"),
        subscribed: 234,
        views: 4500,
        conversion: "5.2"
      }
    ];

    for (const siteData of sitesData) {
      await db.insert(sites).values(siteData);
    }
    console.log(`✅ Created ${sitesData.length} sites`);

    // Seed automations
    console.log("⚡ Seeding automations...");
    const automationsData = [
      {
        title: "Welcome Series",
        image: "",
        created: new Date("2025-01-15"),
        sent: 1250,
        opened: 890,
        clicked: 234
      },
      {
        title: "Abandoned Cart",
        image: "",
        created: new Date("2025-01-10"),
        sent: 890,
        opened: 567,
        clicked: 123
      },
      {
        title: "Birthday Campaign",
        image: "",
        created: new Date("2025-01-05"),
        sent: 2340,
        opened: 1567,
        clicked: 456
      }
    ];

    for (const automationData of automationsData) {
      await db.insert(automations).values(automationData);
    }
    console.log(`✅ Created ${automationsData.length} automations`);

    console.log("🎉 Seeding completed successfully!");
    console.log("📊 Summary:");
    console.log(`   - Forms: ${formsData.length}`);
    console.log(`   - Sites: ${sitesData.length}`);
    console.log(`   - Automations: ${automationsData.length}`);

  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

// Always run the seeding
console.log("🚀 Starting seeding script...");
seedFormsSitesAutomations()
  .then(() => {
    console.log("🎉 Seeding script completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 Seeding script failed:", error);
    process.exit(1);
  });
