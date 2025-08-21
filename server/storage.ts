import { 
  users, 
  subscribers, 
  campaigns, 
  dashboardMetrics, 
  subscriberGrowth, 
  campaignPerformance,
  type User, 
  type InsertUser,
  type Subscriber,
  type InsertSubscriber,
  type Campaign,
  type InsertCampaign,
  type DashboardMetrics,
  type InsertDashboardMetrics,
  type SubscriberGrowth,
  type InsertSubscriberGrowth,
  type CampaignPerformance,
  type InsertCampaignPerformance
} from "@shared/schema";
import type { HeaderConfig } from "@shared/types";
import { db } from "./db";
import { eq, desc, sql, and } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Subscribers
  getSubscribers(limit?: number, offset?: number): Promise<Subscriber[]>;
  getSubscriber(id: string): Promise<Subscriber | undefined>;
  createSubscriber(subscriber: InsertSubscriber): Promise<Subscriber>;
  updateSubscriber(id: string, subscriber: Partial<InsertSubscriber>): Promise<Subscriber | undefined>;
  deleteSubscriber(id: string): Promise<boolean>;
  getSubscriberCount(): Promise<number>;
  
  // Campaigns
  getCampaigns(limit?: number, offset?: number): Promise<Campaign[]>;
  getCampaign(id: string): Promise<Campaign | undefined>;
  createCampaign(campaign: InsertCampaign): Promise<Campaign>;
  updateCampaign(id: string, campaign: Partial<InsertCampaign>): Promise<Campaign | undefined>;
  deleteCampaign(id: string): Promise<boolean>;
  getLatestCampaign(): Promise<Campaign | undefined>;
  
  // Dashboard Metrics
  getDashboardMetrics(): Promise<DashboardMetrics | undefined>;
  updateDashboardMetrics(metrics: InsertDashboardMetrics): Promise<DashboardMetrics>;
  
  // Subscriber Growth
  getSubscriberGrowth(days?: number): Promise<SubscriberGrowth[]>;
  addSubscriberGrowthEntry(entry: InsertSubscriberGrowth): Promise<SubscriberGrowth>;
  
  // Campaign Performance
  getCampaignPerformance(): Promise<CampaignPerformance[]>;
  updateCampaignPerformance(performance: InsertCampaignPerformance): Promise<CampaignPerformance>;
  
  // Header Configuration
  getHeaderConfig(): Promise<HeaderConfig>;
  updateHeaderConfig(config: HeaderConfig): Promise<HeaderConfig>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // Subscribers
  async getSubscribers(limit = 50, offset = 0): Promise<Subscriber[]> {
    return await db.select().from(subscribers)
      .orderBy(desc(subscribers.subscribedAt))
      .limit(limit)
      .offset(offset);
  }

  async getSubscriber(id: string): Promise<Subscriber | undefined> {
    const [subscriber] = await db.select().from(subscribers).where(eq(subscribers.id, id));
    return subscriber || undefined;
  }

  async createSubscriber(subscriber: InsertSubscriber): Promise<Subscriber> {
    const [newSubscriber] = await db
      .insert(subscribers)
      .values(subscriber)
      .returning();
    return newSubscriber;
  }

  async updateSubscriber(id: string, subscriber: Partial<InsertSubscriber>): Promise<Subscriber | undefined> {
    const [updated] = await db
      .update(subscribers)
      .set(subscriber)
      .where(eq(subscribers.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteSubscriber(id: string): Promise<boolean> {
    const result = await db.delete(subscribers).where(eq(subscribers.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  async getSubscriberCount(): Promise<number> {
    const [result] = await db.select({ count: sql<number>`count(*)` }).from(subscribers);
    return result.count;
  }

  // Campaigns
  async getCampaigns(limit = 50, offset = 0): Promise<Campaign[]> {
    return await db.select().from(campaigns)
      .orderBy(desc(campaigns.createdAt))
      .limit(limit)
      .offset(offset);
  }

  async getCampaign(id: string): Promise<Campaign | undefined> {
    const [campaign] = await db.select().from(campaigns).where(eq(campaigns.id, id));
    return campaign || undefined;
  }

  async createCampaign(campaign: InsertCampaign): Promise<Campaign> {
    const [newCampaign] = await db
      .insert(campaigns)
      .values(campaign)
      .returning();
    return newCampaign;
  }

  async updateCampaign(id: string, campaign: Partial<InsertCampaign>): Promise<Campaign | undefined> {
    const [updated] = await db
      .update(campaigns)
      .set(campaign)
      .where(eq(campaigns.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteCampaign(id: string): Promise<boolean> {
    const result = await db.delete(campaigns).where(eq(campaigns.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  async getLatestCampaign(): Promise<Campaign | undefined> {
    const [campaign] = await db.select().from(campaigns)
      .where(eq(campaigns.status, "sent"))
      .orderBy(desc(campaigns.sentAt))
      .limit(1);
    return campaign || undefined;
  }

  // Dashboard Metrics
  async getDashboardMetrics(): Promise<DashboardMetrics | undefined> {
    const [metrics] = await db.select().from(dashboardMetrics)
      .orderBy(desc(dashboardMetrics.updatedAt))
      .limit(1);
    
    if (!metrics) {
      // Create default metrics if none exist
      const [newMetrics] = await db
        .insert(dashboardMetrics)
        .values({})
        .returning();
      return newMetrics;
    }
    
    return metrics;
  }

  async updateDashboardMetrics(metrics: InsertDashboardMetrics): Promise<DashboardMetrics> {
    const existing = await this.getDashboardMetrics();
    
    if (existing) {
      const [updated] = await db
        .update(dashboardMetrics)
        .set({ ...metrics, updatedAt: sql`now()` })
        .where(eq(dashboardMetrics.id, existing.id))
        .returning();
      return updated;
    } else {
      const [newMetrics] = await db
        .insert(dashboardMetrics)
        .values(metrics)
        .returning();
      return newMetrics;
    }
  }

  // Subscriber Growth
  async getSubscriberGrowth(days = 30): Promise<SubscriberGrowth[]> {
    return await db.select().from(subscriberGrowth)
      .orderBy(desc(subscriberGrowth.date))
      .limit(days);
  }

  async addSubscriberGrowthEntry(entry: InsertSubscriberGrowth): Promise<SubscriberGrowth> {
    const [newEntry] = await db
      .insert(subscriberGrowth)
      .values(entry)
      .returning();
    return newEntry;
  }

  // Campaign Performance
  async getCampaignPerformance(): Promise<CampaignPerformance[]> {
    return await db.select().from(campaignPerformance);
  }

  async updateCampaignPerformance(performance: InsertCampaignPerformance): Promise<CampaignPerformance> {
    const [existing] = await db.select().from(campaignPerformance)
      .where(eq(campaignPerformance.period, performance.period));
    
    if (existing) {
      const [updated] = await db
        .update(campaignPerformance)
        .set(performance)
        .where(eq(campaignPerformance.id, existing.id))
        .returning();
      return updated;
    } else {
      const [newPerformance] = await db
        .insert(campaignPerformance)
        .values(performance)
        .returning();
      return newPerformance;
    }
  }

  // Header Configuration - stored in memory for admin panel management
  private headerConfig: HeaderConfig = {
    company: {
      logo: "ML",
      logoColor: "bg-orange-500",
      name: "Great Daily Blog",
      plan: "Free plan"
    },
    user: {
      name: "Omar Altiq",
      email: "pimepatricads@gmail.com"
    },
    notifications: {
      hasNotifications: true,
      notificationCount: 1
    }
  };

  async getHeaderConfig(): Promise<HeaderConfig> {
    return this.headerConfig;
  }

  async updateHeaderConfig(config: HeaderConfig): Promise<HeaderConfig> {
    this.headerConfig = { ...config };
    return this.headerConfig;
  }
}

export const storage = new DatabaseStorage();
