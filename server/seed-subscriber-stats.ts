import { db } from "./db";
import { 
  subscriberStats, 
  subscriberEngagementStats, 
  readingEnvironmentStats, 
  emailDomainStats, 
  emailClientStats, 
  subscriberGrowth 
} from "@shared/schema";

async function seedSubscriberStats() {
  try {
    console.log("Seeding subscriber stats...");

    // Seed basic subscriber stats
    await db.insert(subscriberStats).values({
      avgOpenRate: "7.21",
      avgClickRate: "0.25",
      newSubscribersMonth: 25713,
      avgUnsubscribes: 32
    });

    // Seed engagement stats
    await db.insert(subscriberEngagementStats).values([
      { engagementLevel: "Read never", percentage: "92.79" },
      { engagementLevel: "Read sometimes", percentage: "0.00" },
      { engagementLevel: "Read often", percentage: "7.21" }
    ]);

    // Seed reading environment stats
    await db.insert(readingEnvironmentStats).values([
      { environment: "Webmail", percentage: "95.72" },
      { environment: "Desktop", percentage: "3.66" },
      { environment: "Mobile", percentage: "0.62" }
    ]);

    // Seed top domains
    await db.insert(emailDomainStats).values([
      { domain: "gmail.com", count: 12336, percentage: "47.98" },
      { domain: "yahoo.com", count: 6722, percentage: "26.14" },
      { domain: "aol.com", count: 2375, percentage: "9.24" },
      { domain: "hotmail.com", count: 1694, percentage: "6.59" },
      { domain: "comcast.net", count: 198, percentage: "0.77" }
    ]);

    // Seed top email clients
    await db.insert(emailClientStats).values([
      { client: "Unknown", count: 768, percentage: "68.51" },
      { client: "Gmail Image Proxy", count: 296, percentage: "26.40" },
      { client: "Chrome", count: 29, percentage: "2.59" },
      { client: "Yahoo! Mail Proxy", count: 7, percentage: "0.62" },
      { client: "Internet Explorer", count: 6, percentage: "0.54" }
    ]);

    // Seed monthly growth data (last 12 months)
    const months = [
      { month: "January", year: "2024", value: 2100 },
      { month: "February", year: "2024", value: 2300 },
      { month: "March", year: "2024", value: 2500 },
      { month: "April", year: "2024", value: 2700 },
      { month: "May", year: "2024", value: 2900 },
      { month: "June", year: "2024", value: 3100 },
      { month: "July", year: "2024", value: 3300 },
      { month: "August", year: "2024", value: 3500 },
      { month: "September", year: "2024", value: 3700 },
      { month: "October", year: "2024", value: 3900 },
      { month: "November", year: "2024", value: 4100 },
      { month: "December", year: "2024", value: 4300 }
    ];

    for (const monthData of months) {
      const date = new Date(`${monthData.month} 1, ${monthData.year}`);
      await db.insert(subscriberGrowth).values({
        date: date.toISOString(),
        count: monthData.value
      });
    }

    console.log("Subscriber stats seeded successfully!");
  } catch (error) {
    console.error("Error seeding subscriber stats:", error);
  } finally {
    await db.end();
  }
}

// Run the seeding function
seedSubscriberStats();
