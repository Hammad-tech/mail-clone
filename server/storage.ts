import { 
  users, 
  subscribers, 
  campaigns, 
  dashboardMetrics, 
  subscriberGrowth, 
  campaignPerformance,
  segments,
  groups,
  subscriberFields,
  subscriberStats,
  subscriberActivity,
  subscriberImportHistory,
  subscriberEngagementStats,
  readingEnvironmentStats,
  emailDomainStats,
  emailClientStats,
  forms,
  sites,
  automations,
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
  type InsertCampaignPerformance,
  type Segment,
  type InsertSegment,
  type Group,
  type InsertGroup,
  type SubscriberField,
  type InsertSubscriberField,
  type SubscriberStats,
  type InsertSubscriberStats,
  type SubscriberActivity,
  type InsertSubscriberActivity,
  type SubscriberImportHistory,
  type InsertSubscriberImportHistory,
  type Form,
  type InsertForm,
  type Site,
  type InsertSite,
  type Automation,
  type InsertAutomation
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
  createSubscribers(subscriberList: InsertSubscriber[]): Promise<Subscriber[]>;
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

  // Segments
  getSegments(): Promise<Segment[]>;
  createSegment(segment: InsertSegment): Promise<Segment>;

  // Groups
  getGroups(): Promise<Group[]>;
  createGroup(group: InsertGroup): Promise<Group>;
  updateGroup(id: string, group: Partial<InsertGroup>): Promise<Group | undefined>;

  // Subscriber Fields
  getSubscriberFields(): Promise<SubscriberField[]>;
  createSubscriberField(field: InsertSubscriberField): Promise<SubscriberField>;

  // Subscriber Stats
  getSubscriberStats(): Promise<any>;
  updateSubscriberStats(stats: any): Promise<any>;

  // Subscriber Activity
  getSubscriberActivity(subscriberId: string): Promise<SubscriberActivity[]>;
  createSubscriberActivity(activity: InsertSubscriberActivity): Promise<SubscriberActivity>;

  // Cleanup and History
  getInactiveSubscriberCount(): Promise<number>;
  getSubscriberImportHistory(): Promise<SubscriberImportHistory[]>;
  createSubscriberImportHistory(history: InsertSubscriberImportHistory): Promise<SubscriberImportHistory>;

  // Forms
  getForms(limit?: number, offset?: number): Promise<Form[]>;
  getForm(id: string): Promise<Form | undefined>;
  createForm(form: InsertForm): Promise<Form>;
  updateForm(id: string, form: Partial<InsertForm>): Promise<Form | undefined>;
  deleteForm(id: string): Promise<boolean>;
  getFormCount(): Promise<number>;

  // Sites
  getSites(limit?: number, offset?: number): Promise<Site[]>;
  getSite(id: string): Promise<Site | undefined>;
  createSite(site: InsertSite): Promise<Site>;
  updateSite(id: string, site: Partial<InsertSite>): Promise<Site | undefined>;
  deleteSite(id: string): Promise<boolean>;
  getSiteCount(): Promise<number>;

  // Automations
  getAutomations(limit?: number, offset?: number): Promise<Automation[]>;
  getAutomation(id: string): Promise<Automation | undefined>;
  createAutomation(automation: InsertAutomation): Promise<Automation>;
  updateAutomation(id: string, automation: Partial<InsertAutomation>): Promise<Automation | undefined>;
  deleteAutomation(id: string): Promise<boolean>;
  getAutomationCount(): Promise<number>;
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

  async createSubscribers(subscriberList: InsertSubscriber[]): Promise<Subscriber[]> {
    const newSubscribers = await db
      .insert(subscribers)
      .values(subscriberList)
      .returning();
    return newSubscribers;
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

  // Segments
  async getSegments(): Promise<Segment[]> {
    return await db.select().from(segments).orderBy(desc(segments.createdAt));
  }

  async createSegment(segment: InsertSegment): Promise<Segment> {
    const [newSegment] = await db
      .insert(segments)
      .values(segment)
      .returning();
    return newSegment;
  }

  // Groups
  async getGroups(): Promise<Group[]> {
    return await db.select().from(groups).orderBy(desc(groups.createdAt));
  }

  async createGroup(group: InsertGroup): Promise<Group> {
    const [newGroup] = await db
      .insert(groups)
      .values(group)
      .returning();
    return newGroup;
  }

  async updateGroup(id: string, group: Partial<InsertGroup>): Promise<Group | undefined> {
    const [updated] = await db
      .update(groups)
      .set(group)
      .where(eq(groups.id, id))
      .returning();
    return updated || undefined;
  }

  // Subscriber Fields
  async getSubscriberFields(): Promise<SubscriberField[]> {
    return await db.select().from(subscriberFields).orderBy(subscriberFields.name);
  }

  async createSubscriberField(field: InsertSubscriberField): Promise<SubscriberField> {
    const [newField] = await db
      .insert(subscriberFields)
      .values(field)
      .returning();
    return newField;
  }

  // Subscriber Stats
  async getSubscriberStats(): Promise<any> {
    try {
      // Get basic stats
      const [basicStats] = await db.select().from(subscriberStats).limit(1);
      
      // Get engagement stats
      const engagementStats = await db.select().from(subscriberEngagementStats);
      
      // Get reading environment stats
      const readingEnvironment = await db.select().from(readingEnvironmentStats);
      
      // Get top domains
      const topDomains = await db.select().from(emailDomainStats).orderBy(desc(emailDomainStats.count)).limit(5);
      
      // Get top email clients
      const topEmailClients = await db.select().from(emailClientStats).orderBy(desc(emailClientStats.count)).limit(5);
      
      // Get subscriber growth for monthly data
      const monthlyGrowth = await db.select().from(subscriberGrowth).orderBy(desc(subscriberGrowth.date)).limit(12);
      
      // Combine all stats into comprehensive structure
      const comprehensiveStats = {
        avgOpenRate: parseFloat(basicStats?.avgOpenRate?.toString() || '0'),
        avgClickRate: parseFloat(basicStats?.avgClickRate?.toString() || '0'),
        newSubscribersMonth: basicStats?.newSubscribersMonth || 0,
        avgUnsubscribes: basicStats?.avgUnsubscribes || 0,
        monthlyGrowth: monthlyGrowth.map(item => ({
          month: new Date(item.date).toLocaleDateString('en-US', { month: 'long' }),
          year: new Date(item.date).getFullYear().toString(),
          value: item.count
        })),
        engagementStats: engagementStats.map(item => ({
          label: item.engagementLevel,
          percentage: parseFloat(item.percentage?.toString() || '0')
        })),
        readingEnvironment: readingEnvironment.map(item => ({
          label: item.environment,
          percentage: parseFloat(item.percentage?.toString() || '0')
        })),
        topDomains: topDomains.map(item => ({
          domain: item.domain,
          count: item.count,
          percentage: parseFloat(item.percentage?.toString() || '0')
        })),
        topEmailClients: topEmailClients.map(item => ({
          client: item.client,
          count: item.count,
          percentage: parseFloat(item.percentage?.toString() || '0')
        }))
      };
      
      return comprehensiveStats;
    } catch (error) {
      console.error('Error fetching comprehensive subscriber stats:', error);
      return undefined;
    }
  }

  async updateSubscriberStats(stats: any): Promise<any> {
    try {
      // Update basic subscriber stats
      let [existingStats] = await db.select().from(subscriberStats).limit(1);
      
      if (existingStats) {
        await db
          .update(subscriberStats)
          .set({
            avgOpenRate: stats.avgOpenRate?.toString() || '0.00',
            avgClickRate: stats.avgClickRate?.toString() || '0.00',
            newSubscribersMonth: stats.newSubscribersMonth || 0,
            avgUnsubscribes: stats.avgUnsubscribes || 0,
            updatedAt: new Date()
          })
          .where(eq(subscriberStats.id, existingStats.id));
      } else {
        await db.insert(subscriberStats).values({
          avgOpenRate: stats.avgOpenRate?.toString() || '0.00',
          avgClickRate: stats.avgClickRate?.toString() || '0.00',
          newSubscribersMonth: stats.newSubscribersMonth || 0,
          avgUnsubscribes: stats.avgUnsubscribes || 0,
          updatedAt: new Date()
        });
      }

      // Update engagement stats
      if (stats.engagementStats) {
        // Clear existing engagement stats
        await db.delete(subscriberEngagementStats);
        
        // Insert new engagement stats
        for (const engagement of stats.engagementStats) {
          await db.insert(subscriberEngagementStats).values({
            engagementLevel: engagement.label,
            percentage: engagement.percentage?.toString() || '0.00'
          });
        }
      }

      // Update reading environment stats
      if (stats.readingEnvironment) {
        // Clear existing reading environment stats
        await db.delete(readingEnvironmentStats);
        
        // Insert new reading environment stats
        for (const env of stats.readingEnvironment) {
          await db.insert(readingEnvironmentStats).values({
            environment: env.label,
            percentage: env.percentage?.toString() || '0.00'
          });
        }
      }

      // Update top domains
      if (stats.topDomains) {
        // Clear existing domain stats
        await db.delete(emailDomainStats);
        
        // Insert new domain stats
        for (const domain of stats.topDomains) {
          await db.insert(emailDomainStats).values({
            domain: domain.domain,
            count: domain.count || 0,
            percentage: domain.percentage?.toString() || '0.00'
          });
        }
      }

      // Update top email clients
      if (stats.topEmailClients) {
        // Clear existing email client stats
        await db.delete(emailClientStats);
        
        // Insert new email client stats
        for (const client of stats.topEmailClients) {
          await db.insert(emailClientStats).values({
            client: client.client,
            count: client.count || 0,
            percentage: client.percentage?.toString() || '0.00'
          });
        }
      }

      // Update monthly growth
      if (stats.monthlyGrowth) {
        // Clear existing growth data
        await db.delete(subscriberGrowth);
        
        // Insert new growth data
        for (const growth of stats.monthlyGrowth) {
          const date = new Date(`${growth.month} 1, ${growth.year}`);
          await db.insert(subscriberGrowth).values({
            date: date.toISOString(),
            count: growth.value || 0
          });
        }
      }

      // Return updated stats
      return await this.getSubscriberStats();
    } catch (error) {
      console.error('Error updating subscriber stats:', error);
      throw error;
    }
  }

  // Subscriber Activity
  async getSubscriberActivity(subscriberId: string): Promise<SubscriberActivity[]> {
    return await db.select().from(subscriberActivity)
      .where(eq(subscriberActivity.subscriberId, subscriberId))
      .orderBy(desc(subscriberActivity.timestamp));
  }

  async createSubscriberActivity(activity: InsertSubscriberActivity): Promise<SubscriberActivity> {
    const [newActivity] = await db
      .insert(subscriberActivity)
      .values(activity)
      .returning();
    return newActivity;
  }

  // Cleanup and History
  async getInactiveSubscriberCount(): Promise<number> {
    // For now, return 0 as shown in the screenshots
    return 0;
  }

  async getSubscriberImportHistory(): Promise<SubscriberImportHistory[]> {
    return await db.select().from(subscriberImportHistory)
      .orderBy(desc(subscriberImportHistory.importedAt));
  }

  async createSubscriberImportHistory(history: InsertSubscriberImportHistory): Promise<SubscriberImportHistory> {
    const [newHistory] = await db
      .insert(subscriberImportHistory)
      .values(history)
      .returning();
    return newHistory;
  }

  // Forms
  async getForms(limit = 50, offset = 0): Promise<Form[]> {
    return await db.select().from(forms)
      .orderBy(desc(forms.createdAt))
      .limit(limit)
      .offset(offset);
  }

  async getForm(id: string): Promise<Form | undefined> {
    const [form] = await db.select().from(forms).where(eq(forms.id, id));
    return form || undefined;
  }

  async createForm(form: InsertForm): Promise<Form> {
    const [newForm] = await db
      .insert(forms)
      .values(form)
      .returning();
    return newForm;
  }

  async updateForm(id: string, form: Partial<InsertForm>): Promise<Form | undefined> {
    const [updated] = await db
      .update(forms)
      .set(form)
      .where(eq(forms.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteForm(id: string): Promise<boolean> {
    const result = await db.delete(forms).where(eq(forms.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  async getFormCount(): Promise<number> {
    const [result] = await db.select({ count: sql<number>`count(*)` }).from(forms);
    return result.count;
  }

  // Sites
  async getSites(limit = 50, offset = 0): Promise<Site[]> {
    return await db.select().from(sites)
      .orderBy(desc(sites.createdAt))
      .limit(limit)
      .offset(offset);
  }

  async getSite(id: string): Promise<Site | undefined> {
    const [site] = await db.select().from(sites).where(eq(sites.id, id));
    return site || undefined;
  }

  async createSite(site: InsertSite): Promise<Site> {
    const [newSite] = await db
      .insert(sites)
      .values(site)
      .returning();
    return newSite;
  }

  async updateSite(id: string, site: Partial<InsertSite>): Promise<Site | undefined> {
    const [updated] = await db
      .update(sites)
      .set(site)
      .where(eq(sites.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteSite(id: string): Promise<boolean> {
    const result = await db.delete(sites).where(eq(sites.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  async getSiteCount(): Promise<number> {
    const [result] = await db.select({ count: sql<number>`count(*)` }).from(sites);
    return result.count;
  }

  // Automations
  async getAutomations(limit = 50, offset = 0): Promise<Automation[]> {
    return await db.select().from(automations)
      .orderBy(desc(automations.createdAt))
      .limit(limit)
      .offset(offset);
  }

  async getAutomation(id: string): Promise<Automation | undefined> {
    const [automation] = await db.select().from(automations).where(eq(automations.id, id));
    return automation || undefined;
  }

  async createAutomation(automation: InsertAutomation): Promise<Automation> {
    const [newAutomation] = await db
      .insert(automations)
      .values(automation)
      .returning();
    return newAutomation;
  }

  async updateAutomation(id: string, automation: Partial<InsertAutomation>): Promise<Automation | undefined> {
    const [updated] = await db
      .update(automations)
      .set(automation)
      .where(eq(automations.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteAutomation(id: string): Promise<boolean> {
    const result = await db.delete(automations).where(eq(automations.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  async getAutomationCount(): Promise<number> {
    const [result] = await db.select({ count: sql<number>`count(*)` }).from(automations);
    return result.count;
  }
}

export const storage = new DatabaseStorage();
