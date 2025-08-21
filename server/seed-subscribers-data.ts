import { db } from "./db";
import { 
  subscribers, 
  groups, 
  subscriberFields, 
  subscriberStats, 
  subscriberImportHistory,
  subscriberActivity
} from "@shared/schema";

export async function seedSubscribersData() {
  try {
    console.log("Seeding subscribers data...");

    // Add sample subscribers
    const sampleSubscribers = [
      {
        email: "milan0755@gmail.com",
        firstName: "Milan",
        lastName: "Patel",
        status: "active"
      },
      {
        email: "angelamitchell@gmail.com", 
        firstName: "Angela",
        lastName: "Mitchell",
        status: "active"
      },
      {
        email: "dasianaelane6@gmail.com",
        firstName: "Dasiana", 
        lastName: "Lane",
        status: "active"
      },
      {
        email: "caneishabrunson89@gmail.com",
        firstName: "Caneisha",
        lastName: "Brunson", 
        status: "active"
      },
      {
        email: "shawanjohnson6@gmail.com",
        firstName: "Shawan",
        lastName: "Johnson",
        status: "active"
      },
      {
        email: "brittneytobinson54@gmail.com",
        firstName: "Brittney",
        lastName: "Robinson",
        status: "active"
      },
      {
        email: "akolumber@yahoo.com",
        firstName: "Andrew",
        lastName: "Kolumber",
        status: "active"
      },
      {
        email: "bst.saviour@gmail.com",
        firstName: "Best",
        lastName: "Saviour",
        status: "active"
      },
      {
        email: "natethebreadman@gmail.com",
        firstName: "Nate",
        lastName: "Breadman",
        status: "active"
      },
      {
        email: "durhammonique@rocketmail.com",
        firstName: "Durham",
        lastName: "Monique",
        status: "active"
      },
      {
        email: "tyestiancaster@yahoo.com",
        firstName: "Tyestian",
        lastName: "Caster",
        status: "active"
      },
      {
        email: "bethzaida.mangual@yahoo.com",
        firstName: "Bethzaida",
        lastName: "Mangual",
        status: "active"
      },
      {
        email: "docaravind09@yahoo.in",
        firstName: "Doc",
        lastName: "Aravind",
        status: "active"
      },
      {
        email: "bebopeople@yahoo.com",
        firstName: "Bebo",
        lastName: "People",
        status: "active"
      },
      {
        email: "tenday125@gmail.com",
        firstName: "Tenday",
        lastName: "Smith",
        status: "active"
      },
      {
        email: "ratcliffashley9@gmail.com",
        firstName: "Ratcliff",
        lastName: "Ashley",
        status: "active"
      },
      {
        email: "subasic.fadila@gmail.com",
        firstName: "Subasic",
        lastName: "Fadila",
        status: "active"
      }
    ];

    // Insert subscribers
    for (const subscriber of sampleSubscribers) {
      await db.insert(subscribers).values(subscriber).onConflictDoNothing();
    }

    // Add sample groups
    const sampleGroups = [
      {
        name: "Landing Page for Email Subscribers",
        description: "Subscribers from landing page",
        subscriberCount: 2,
        openRate: "100.00",
        clickRate: "75.00"
      },
      {
        name: "Website",
        description: "Website subscribers", 
        subscriberCount: 0,
        openRate: "0.00",
        clickRate: "0.00"
      }
    ];

    for (const group of sampleGroups) {
      await db.insert(groups).values(group).onConflictDoNothing();
    }

    // Add sample subscriber fields
    const sampleFields = [
      {
        name: "Zip",
        type: "TEXT",
        tag: "{$z_i_p}"
      },
      {
        name: "State", 
        type: "TEXT",
        tag: "{$state}"
      },
      {
        name: "Phone",
        type: "TEXT", 
        tag: "{$phone}"
      },
      {
        name: "Name",
        type: "TEXT",
        tag: "{$name}"
      },
      {
        name: "Last name",
        type: "TEXT",
        tag: "{$last_name}"
      }
    ];

    for (const field of sampleFields) {
      await db.insert(subscriberFields).values(field).onConflictDoNothing();
    }

    // Add subscriber stats
    const stats = {
      avgOpenRate: "7.21",
      avgClickRate: "0.25", 
      newSubscribersMonth: 25713,
      avgUnsubscribes: 32
    };

    await db.insert(subscriberStats).values(stats).onConflictDoNothing();

    // Add import history
    const importHistory = [
      {
        fileName: "CSV/Text file",
        totalSubscribers: 2300,
        subscribersAdded: 2197
      },
      {
        fileName: "CSV/Text file", 
        totalSubscribers: 19921,
        subscribersAdded: 16901
      },
      {
        fileName: "CSV/Text file",
        totalSubscribers: 10831,
        subscribersAdded: 10210
      }
    ];

    for (const history of importHistory) {
      await db.insert(subscriberImportHistory).values(history).onConflictDoNothing();
    }

    console.log("Successfully seeded subscribers data");

  } catch (error) {
    console.error("Error seeding subscribers data:", error);
    throw error;
  }
}