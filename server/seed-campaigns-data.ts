import { db } from "./db";
import { campaigns, campaignReports, campaignSubscriberActivity, campaignLinkActivity, subscribers } from "@shared/schema";

export async function seedCampaignsData() {
  try {
    console.log("Seeding campaigns data...");

    // Add sample campaigns
    const sampleCampaigns = [
      {
        title: "Home Renovation Tips",
        subject: "Renovating? Avoid costly mistakes with these expert tips! 🏡✨",
        type: "regular",
        status: "sent",
        content: "A successful home renovation isn't just about picking colors and materials—it's about careful planning and smart decision-making.",
        imageUrl: "https://images.unsplash.com/photo-1581091215367-59ab6b3e7c3d?q=80&w=1460&auto=format&fit=crop",
        recipientCount: 19123,
        deliveredCount: 19123,
        openedCount: 1184,
        clickedCount: 39,
        unsubscribedCount: 63,
        spamCount: 0,
        sentAt: new Date("2025-04-03T19:14:05.000Z")
      },
      {
        title: "Weekly Newsletter",
        subject: "This Week's Top Stories and Updates",
        type: "regular",
        status: "sent",
        content: "Stay updated with the latest news and insights from our team.",
        recipientCount: 15000,
        deliveredCount: 14950,
        openedCount: 2250,
        clickedCount: 450,
        unsubscribedCount: 30,
        spamCount: 0,
        sentAt: new Date("2025-04-01T10:00:00.000Z")
      },
      {
        title: "Product Launch Announcement",
        subject: "🚀 New Feature Released: See What's New!",
        type: "regular",
        status: "sent",
        content: "We're excited to announce our latest product features that will revolutionize your experience.",
        recipientCount: 25000,
        deliveredCount: 24800,
        openedCount: 3720,
        clickedCount: 1240,
        unsubscribedCount: 50,
        spamCount: 0,
        sentAt: new Date("2025-03-28T14:30:00.000Z")
      },
      {
        title: "Welcome Series - Day 1",
        subject: "Welcome to Our Community! 👋",
        type: "automation",
        status: "sent",
        content: "We're thrilled to have you join our community. Let's get started on this amazing journey together.",
        recipientCount: 5000,
        deliveredCount: 5000,
        openedCount: 3500,
        clickedCount: 1250,
        unsubscribedCount: 25,
        spamCount: 0,
        sentAt: new Date("2025-04-02T09:00:00.000Z")
      },
      {
        title: "Monthly Digest",
        subject: "April 2025: Your Monthly Roundup",
        type: "regular",
        status: "draft",
        content: "Here's what happened in April and what's coming up next month.",
        recipientCount: 0,
        deliveredCount: 0,
        openedCount: 0,
        clickedCount: 0,
        unsubscribedCount: 0,
        spamCount: 0
      }
    ];

    // Insert campaigns
    for (const campaign of sampleCampaigns) {
      await db.insert(campaigns).values(campaign).onConflictDoNothing();
    }

    // Get the inserted campaigns to create reports
    const insertedCampaigns = await db.select().from(campaigns);

    // Add sample campaign reports
    const sampleReports = [
      {
        campaignId: insertedCampaigns[0]?.id || "",
        totalEmailsSent: 19123,
        opened: 1184,
        clicked: 39,
        unsubscribed: 63,
        hardBounce: 3534,
        softBounce: 1665,
        spamComplaints: 0,
        forwarded: 0,
        socialInteractions: 0,
        desktopPercentage: 4,
        mobilePercentage: 1,
        webmailPercentage: 95,
        emailSubject: "Renovating? Avoid costly mistakes with these expert tips! 🏡✨",
        emailSender: "noreply@mailclone.com",
        emailLanguage: "English"
      },
      {
        campaignId: insertedCampaigns[1]?.id || "",
        totalEmailsSent: 15000,
        opened: 2250,
        clicked: 450,
        unsubscribed: 30,
        hardBounce: 50,
        softBounce: 0,
        spamComplaints: 0,
        forwarded: 0,
        socialInteractions: 0,
        desktopPercentage: 30,
        mobilePercentage: 40,
        webmailPercentage: 30,
        emailSubject: "This Week's Top Stories and Updates",
        emailSender: "noreply@mailclone.com",
        emailLanguage: "English"
      },
      {
        campaignId: insertedCampaigns[2]?.id || "",
        totalEmailsSent: 25000,
        opened: 3720,
        clicked: 1240,
        unsubscribed: 50,
        hardBounce: 200,
        softBounce: 0,
        spamComplaints: 0,
        forwarded: 0,
        socialInteractions: 0,
        desktopPercentage: 25,
        mobilePercentage: 35,
        webmailPercentage: 40,
        emailSubject: "🚀 New Feature Released: See What's New!",
        emailSender: "noreply@mailclone.com",
        emailLanguage: "English"
      }
    ];

    for (const report of sampleReports) {
      if (report.campaignId) {
        await db.insert(campaignReports).values(report).onConflictDoNothing();
      }
    }

    // Get existing subscribers to use real IDs
    const existingSubscribers = await db.select().from(subscribers).limit(10);
    console.log(`👥 Found ${existingSubscribers.length} existing subscribers`);
    
    if (existingSubscribers.length === 0) {
      console.log("⚠️ No subscribers found, creating some test subscribers first...");
      // Create some test subscribers if none exist
      const testSubscribers = [
        { email: "user1@example.com", firstName: "User", lastName: "One", status: "active" },
        { email: "user2@example.com", firstName: "User", lastName: "Two", status: "active" },
        { email: "user3@example.com", firstName: "User", lastName: "Three", status: "active" },
        { email: "user4@example.com", firstName: "User", lastName: "Four", status: "active" },
        { email: "user5@example.com", firstName: "User", lastName: "Five", status: "active" },
      ];
      
      for (const sub of testSubscribers) {
        await db.insert(subscribers).values(sub).onConflictDoNothing();
      }
      
      // Get the newly created subscribers
      const newSubscribers = await db.select().from(subscribers).limit(10);
      console.log(`✅ Created ${newSubscribers.length} test subscribers`);
      existingSubscribers.push(...newSubscribers);
    }
    
    // Clear existing subscriber and link activity data to avoid duplicates
    await db.delete(campaignSubscriberActivity);
    await db.delete(campaignLinkActivity);
    console.log("🧹 Cleared existing activity data");

    // Seed campaign subscriber activity for multiple campaigns
    const subscriberActivityData = [];
    for (let campaignIndex = 0; campaignIndex < Math.min(3, insertedCampaigns.length); campaignIndex++) {
      const campaignId = insertedCampaigns[campaignIndex]?.id;
      if (campaignId) {
        // Create subscriber activity for this campaign
        for (let subIndex = 0; subIndex < Math.min(5, existingSubscribers.length); subIndex++) {
          const subscriber = existingSubscribers[subIndex];
          subscriberActivityData.push({
            campaignId,
            subscriberId: subscriber.id,
            email: subscriber.email,
            opens: [0, 1, 2, 1, 0, 1, 2, 1, 0, 1][subIndex],
            clicks: [0, 0, 1, 0, 0, 1, 0, 1, 0, 0][subIndex],
          });
        }
      }
    }

    // Seed campaign link activity for multiple campaigns
    const linkActivityData = [];
    for (let campaignIndex = 0; campaignIndex < Math.min(3, insertedCampaigns.length); campaignIndex++) {
      const campaignId = insertedCampaigns[campaignIndex]?.id;
      if (campaignId) {
        linkActivityData.push(
          {
            campaignId,
            linkUrl: "#cta",
            linkLabel: "Main CTA",
            uniqueClicks: 1245 + (campaignIndex * 100),
            totalClicks: 1250 + (campaignIndex * 100),
          },
          {
            campaignId,
            linkUrl: "#secondary",
            linkLabel: "Secondary Link",
            uniqueClicks: 3 + campaignIndex,
            totalClicks: 5 + campaignIndex,
          },
          {
            campaignId,
            linkUrl: "#unsubscribe",
            linkLabel: "Unsubscribe",
            uniqueClicks: 2 + campaignIndex,
            totalClicks: 2 + campaignIndex,
          }
        );
      }
    }

    try {
      console.log(`📊 Creating ${subscriberActivityData.length} subscriber activities...`);
      console.log(`🔗 Creating ${linkActivityData.length} link activities...`);
      
      // Insert subscriber activity
      for (const activity of subscriberActivityData) {
        await db.insert(campaignSubscriberActivity).values(activity).onConflictDoNothing();
      }
      console.log("✅ Subscriber activity seeded");

      // Insert link activity
      for (const link of linkActivityData) {
        await db.insert(campaignLinkActivity).values(link).onConflictDoNothing();
      }
      console.log("✅ Link activity seeded");
      
      // Verify the data was inserted
      const verifySubscribers = await db.select().from(campaignSubscriberActivity);
      const verifyLinks = await db.select().from(campaignLinkActivity);
      console.log(`🔍 Verification: ${verifySubscribers.length} subscriber activities, ${verifyLinks.length} link activities in database`);
      
    } catch (error) {
      console.error("❌ Error seeding activity data:", error);
    }

    console.log("Successfully seeded campaigns data");

  } catch (error) {
    console.error("Error seeding campaigns data:", error);
    throw error;
  }
}

// Run the seed function
seedCampaignsData()
  .then(() => {
    console.log("Campaigns seeding completed");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Campaigns seeding failed:", error);
    process.exit(1);
  });
