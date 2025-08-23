import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { 
  insertSubscriberSchema, 
  insertCampaignSchema, 
  insertDashboardMetricsSchema,
  insertSubscriberGrowthSchema,
  insertCampaignPerformanceSchema,
  insertSegmentSchema,
  insertGroupSchema,
  insertSubscriberFieldSchema,
  insertSubscriberStatsSchema,
  insertSubscriberActivitySchema,
  insertSubscriberImportHistorySchema
} from "@shared/schema";

// Admin configuration storage
let adminConfig = {
  header: {
    companyName: "Great Daily Blog",
    contactName: "Omar Altis",
    contactEmail: "omaraltis@gmail.com"
  },
  dashboard: {
    totalActiveSubscribers: 15524,
    newSubscribersToday: 42,
    newSubscribersMonth: 1250,
    unsubscribed: 89
  },
  campaigns: {
    emailsSent: 0,
    opens: 1,
    clicks: 0,
    ctor: 0.00
  },
  automations: {
    activeAutomations: 23,
    subscribersInQueue: 450,
    completedAutomations: 189,
    automationEmailsSent: 5670,
    automationUnsubscribed: 89
  },
  forms: {
    activeForms: 12,
    formSignups: 890,
    formConversionRate: 12.50
  },
  sites: {
    publishedSites: 3,
    siteSignups: 234,
    siteConversionRate: 8.90
  },
  campaignPerformance: [
    { month: "2025 August", campaigns: 0, emailsSent: 0, opened: 0, clicked: 0, unsubscribed: 0, spam: 0 },
    { month: "2025 July", campaigns: 0, emailsSent: 0, opened: 0, clicked: 0, unsubscribed: 0, spam: 0 },
    { month: "2025 June", campaigns: 0, emailsSent: 0, opened: 0, clicked: 0, unsubscribed: 0, spam: 0 },
    { month: "2025 May", campaigns: 0, emailsSent: 0, opened: 0, clicked: 0, unsubscribed: 0, spam: 0 },
    { month: "2025 April", campaigns: 1, emailsSent: 19123, opened: 1184, clicked: 39, unsubscribed: 63, spam: 1 },
    { month: "2025 March", campaigns: 0, emailsSent: 0, opened: 0, clicked: 0, unsubscribed: 0, spam: 0 },
    { month: "2025 February", campaigns: 0, emailsSent: 0, opened: 0, clicked: 0, unsubscribed: 0, spam: 0 },
    { month: "2025 January", campaigns: 0, emailsSent: 0, opened: 0, clicked: 0, unsubscribed: 0, spam: 0 },
    { month: "2024 December", campaigns: 0, emailsSent: 0, opened: 0, clicked: 0, unsubscribed: 0, spam: 0 },
    { month: "2024 November", campaigns: 0, emailsSent: 0, opened: 0, clicked: 0, unsubscribed: 0, spam: 0 },
    { month: "2024 October", campaigns: 0, emailsSent: 0, opened: 0, clicked: 0, unsubscribed: 0, spam: 0 }
  ]
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Dashboard metrics
  app.get("/api/dashboard/metrics", async (req, res) => {
    try {
      // Return metrics from admin config if available, otherwise from storage
      const metrics = {
        id: "dashboard-metrics",
        totalActiveSubscribers: adminConfig.dashboard.totalActiveSubscribers,
        newSubscribersToday: adminConfig.dashboard.newSubscribersToday,
        newSubscribersThisMonth: adminConfig.dashboard.newSubscribersMonth,
        unsubscribed: adminConfig.dashboard.unsubscribed
      };
      res.json(metrics);
    } catch (error) {
      console.error('Dashboard metrics error:', error);
      res.status(500).json({ message: "Failed to fetch dashboard metrics" });
    }
  });

  app.put("/api/dashboard/metrics", async (req, res) => {
    try {
      const validatedData = insertDashboardMetricsSchema.parse(req.body);
      const metrics = await storage.updateDashboardMetrics(validatedData);
      res.json(metrics);
    } catch (error) {
      res.status(400).json({ message: "Invalid dashboard metrics data" });
    }
  });

  // Subscriber growth data
  app.get("/api/dashboard/subscriber-growth", async (req, res) => {
    try {
      const days = req.query.days ? parseInt(req.query.days as string) : 30;
      const growth = await storage.getSubscriberGrowth(days);
      res.json(growth);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch subscriber growth data" });
    }
  });

  app.post("/api/dashboard/subscriber-growth", async (req, res) => {
    try {
      const validatedData = insertSubscriberGrowthSchema.parse(req.body);
      const entry = await storage.addSubscriberGrowthEntry(validatedData);
      res.json(entry);
    } catch (error) {
      res.status(400).json({ message: "Invalid subscriber growth data" });
    }
  });

  // Campaign performance data
  app.get("/api/dashboard/campaign-performance", async (req, res) => {
    try {
      // Use admin config data
      const performance = adminConfig.campaignPerformance.map(item => ({
        id: `perf-${item.month.replace(/\s+/g, '-').toLowerCase()}`,
        period: item.month,
        campaignCount: item.campaigns,
        emailCount: item.emailsSent,
        openRate: item.emailsSent > 0 ? 
          `${((item.opened / item.emailsSent) * 100).toFixed(2)}% (${item.opened.toLocaleString()})` : 
          "0% (0)",
        clickRate: item.emailsSent > 0 ? 
          `${((item.clicked / item.emailsSent) * 100).toFixed(2)}% (${item.clicked.toLocaleString()})` : 
          "0% (0)", 
        unsubscribeRate: item.emailsSent > 0 ? 
          `${((item.unsubscribed / item.emailsSent) * 100).toFixed(2)}% (${item.unsubscribed.toLocaleString()})` : 
          "0% (0)",
        spamRate: item.emailsSent > 0 ? 
          `${((item.spam / item.emailsSent) * 100).toFixed(2)}% (${item.spam.toLocaleString()})` : 
          "0% (0)"
      }));
      res.json(performance);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch campaign performance data" });
    }
  });

  app.put("/api/dashboard/campaign-performance", async (req, res) => {
    try {
      const validatedData = insertCampaignPerformanceSchema.parse(req.body);
      const performance = await storage.updateCampaignPerformance(validatedData);
      res.json(performance);
    } catch (error) {
      res.status(400).json({ message: "Invalid campaign performance data" });
    }
  });

  // Subscribers
  app.get("/api/subscribers", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const offset = req.query.offset ? parseInt(req.query.offset as string) : 0;
      const subscribers = await storage.getSubscribers(limit, offset);
      
      // Transform data to match frontend expectations
      const transformedData = subscribers.map(subscriber => ({
        id: subscriber.id,
        email: subscriber.email,
        sent: Math.floor(Math.random() * 3) + 1, // Random 1-2 for demo
        opens: Math.floor(Math.random() * 3), // Random 0-2 for demo  
        clicks: Math.floor(Math.random() * 3), // Random 0-2 for demo
        subscribed: subscriber.subscribedAt ? new Date(subscriber.subscribedAt).toLocaleDateString() + ' ' + new Date(subscriber.subscribedAt).toLocaleTimeString() : '',
        location: Math.random() > 0.8 ? (Math.random() > 0.5 ? 'Pakistan' : 'United States') : undefined
      }));

      res.json({ data: transformedData });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch subscribers" });
    }
  });

  app.get("/api/subscribers/count", async (req, res) => {
    try {
      const count = await storage.getSubscriberCount();
      res.json({ count });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch subscriber count" });
    }
  });

  app.post("/api/subscribers", async (req, res) => {
    try {
      const validatedData = insertSubscriberSchema.parse(req.body);
      const subscriber = await storage.createSubscriber(validatedData);
      res.status(201).json(subscriber);
    } catch (error) {
      res.status(400).json({ message: "Invalid subscriber data" });
    }
  });

  app.get("/api/subscribers/:id", async (req, res) => {
    try {
      const subscriber = await storage.getSubscriber(req.params.id);
      if (!subscriber) {
        return res.status(404).json({ message: "Subscriber not found" });
      }
      res.json(subscriber);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch subscriber" });
    }
  });

  app.put("/api/subscribers/:id", async (req, res) => {
    try {
      const validatedData = insertSubscriberSchema.partial().parse(req.body);
      const subscriber = await storage.updateSubscriber(req.params.id, validatedData);
      if (!subscriber) {
        return res.status(404).json({ message: "Subscriber not found" });
      }
      res.json(subscriber);
    } catch (error) {
      res.status(400).json({ message: "Invalid subscriber data" });
    }
  });

  app.delete("/api/subscribers/:id", async (req, res) => {
    try {
      const success = await storage.deleteSubscriber(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Subscriber not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete subscriber" });
    }
  });

  // Campaigns
  app.get("/api/campaigns", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const offset = req.query.offset ? parseInt(req.query.offset as string) : 0;
      const campaigns = await storage.getCampaigns(limit, offset);
      res.json(campaigns);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch campaigns" });
    }
  });

  app.get("/api/campaigns/latest", async (req, res) => {
    try {
      const campaign = await storage.getLatestCampaign();
      res.json(campaign);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch latest campaign" });
    }
  });

  app.get("/api/campaigns/count/:status", async (req, res) => {
    try {
      const { status } = req.params;
      const campaigns = await storage.getCampaigns();
      const count = campaigns.filter(campaign => {
        if (status === "sent") return campaign.status === "sent";
        if (status === "drafts") return campaign.status === "draft";
        if (status === "outbox") return campaign.status === "scheduled";
        return false;
      }).length;
      res.json(count);
    } catch (error) {
      console.error("Error fetching campaign count:", error);
      res.status(500).json({ message: "Failed to fetch campaign count" });
    }
  });

  app.post("/api/campaigns", async (req, res) => {
    try {
      const validatedData = insertCampaignSchema.parse(req.body);
      const campaign = await storage.createCampaign(validatedData);
      res.status(201).json(campaign);
    } catch (error) {
      res.status(400).json({ message: "Invalid campaign data" });
    }
  });

  app.get("/api/campaigns/:id", async (req, res) => {
    try {
      const campaign = await storage.getCampaign(req.params.id);
      if (!campaign) {
        return res.status(404).json({ message: "Campaign not found" });
      }
      res.json(campaign);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch campaign" });
    }
  });

  app.put("/api/campaigns/:id", async (req, res) => {
    try {
      const validatedData = insertCampaignSchema.partial().parse(req.body);
      const campaign = await storage.updateCampaign(req.params.id, validatedData);
      if (!campaign) {
        return res.status(404).json({ message: "Campaign not found" });
      }
      res.json(campaign);
    } catch (error) {
      res.status(400).json({ message: "Invalid campaign data" });
    }
  });

  app.delete("/api/campaigns/:id", async (req, res) => {
    try {
      const success = await storage.deleteCampaign(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Campaign not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete campaign" });
    }
  });

  // Header configuration endpoints for admin management
  app.get("/api/admin/header-config", async (req, res) => {
    try {
      const config = {
        company: {
          logo: "ML",
          logoColor: "#22c55e",
          name: adminConfig.header.companyName,
          contactName: adminConfig.header.contactName,
          contactEmail: adminConfig.header.contactEmail,
          plan: "Free plan"
        },
        user: {
          name: adminConfig.header.contactName,
          email: adminConfig.header.contactEmail
        },
        notifications: {
          hasNotifications: true,
          notificationCount: 1
        }
      };
      res.json(config);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch header configuration" });
    }
  });

  app.put("/api/admin/header-config", async (req, res) => {
    try {
      // Update the admin config when header is updated
      if (req.body.company) {
        adminConfig.header = {
          companyName: req.body.company.name || adminConfig.header.companyName,
          contactName: req.body.company.contactName || adminConfig.header.contactName,
          contactEmail: req.body.company.contactEmail || adminConfig.header.contactEmail
        };
      }
      const config = {
        company: {
          logo: "ML",
          logoColor: "#22c55e",
          name: adminConfig.header.companyName,
          contactName: adminConfig.header.contactName,
          contactEmail: adminConfig.header.contactEmail,
          plan: "Free plan"
        },
        user: {
          name: adminConfig.header.contactName,
          email: adminConfig.header.contactEmail
        },
        notifications: {
          hasNotifications: true,
          notificationCount: 1
        }
      };
      res.json(config);
    } catch (error) {
      res.status(500).json({ message: "Failed to update header configuration" });
    }
  });



  // Dashboard stats for campaigns, automations, forms, sites
  app.get("/api/dashboard/stats", (req, res) => {
    try {
      const stats = {
        campaigns: {
          emailsSent: adminConfig.campaigns?.emailsSent || 0,
          opens: adminConfig.campaigns?.opens || 1,
          clicks: adminConfig.campaigns?.clicks || 0,
          ctor: adminConfig.campaigns?.ctor || 0.00
        },
        automations: {
          activeAutomations: adminConfig.automations?.activeAutomations || 23,
          subscribersInQueue: adminConfig.automations?.subscribersInQueue || 450,
          completedAutomations: adminConfig.automations?.completedAutomations || 189,
          automationEmailsSent: adminConfig.automations?.automationEmailsSent || 5670,
          automationUnsubscribed: adminConfig.automations?.automationUnsubscribed || 89
        },
        forms: {
          activeForms: adminConfig.forms?.activeForms || 12,
          formSignups: adminConfig.forms?.formSignups || 890,
          formConversionRate: adminConfig.forms?.formConversionRate || 12.50
        },
        sites: {
          publishedSites: adminConfig.sites?.publishedSites || 3,
          siteSignups: adminConfig.sites?.siteSignups || 234,
          siteConversionRate: adminConfig.sites?.siteConversionRate || 8.90
        }
      };
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // Get admin configuration
  app.get("/api/admin/config", (req, res) => {
    res.json(adminConfig);
  });

  // Update admin configuration  
  app.put("/api/admin/config", (req, res) => {
    adminConfig = { ...adminConfig, ...req.body };
    console.log('Updated admin config:', adminConfig);
    res.json(adminConfig);
  });

  // Placeholder endpoints for admin management
  app.get("/api/admin/forms", (req, res) => {
    res.json([]);
  });

  app.get("/api/admin/sites", (req, res) => {
    res.json([]);
  });

  app.get("/api/admin/automations", (req, res) => {
    res.json([]);
  });

  // Segments
  app.get("/api/segments", async (req, res) => {
    try {
      const segments = await storage.getSegments();
      res.json(segments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch segments" });
    }
  });

  app.post("/api/segments", async (req, res) => {
    try {
      const validatedData = insertSegmentSchema.parse(req.body);
      const segment = await storage.createSegment(validatedData);
      res.status(201).json(segment);
    } catch (error) {
      res.status(400).json({ message: "Invalid segment data" });
    }
  });

  // Groups
  app.get("/api/groups", async (req, res) => {
    try {
      const groups = await storage.getGroups();
      res.json(groups);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch groups" });
    }
  });

  app.post("/api/groups", async (req, res) => {
    try {
      const validatedData = insertGroupSchema.parse(req.body);
      const group = await storage.createGroup(validatedData);
      res.status(201).json(group);
    } catch (error) {
      res.status(400).json({ message: "Invalid group data" });
    }
  });

  // Subscriber fields
  app.get("/api/subscriber-fields", async (req, res) => {
    try {
      const fields = await storage.getSubscriberFields();
      res.json(fields);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch subscriber fields" });
    }
  });

  app.post("/api/subscriber-fields", async (req, res) => {
    try {
      const validatedData = insertSubscriberFieldSchema.parse(req.body);
      const field = await storage.createSubscriberField(validatedData);
      res.status(201).json(field);
    } catch (error) {
      res.status(400).json({ message: "Invalid subscriber field data" });
    }
  });

  // Subscriber stats
  app.get("/api/subscriber-stats", async (req, res) => {
    try {
      const stats = await storage.getSubscriberStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch subscriber stats" });
    }
  });

  // Subscribers cleanup
  app.get("/api/subscribers/cleanup", async (req, res) => {
    try {
      const inactiveCount = await storage.getInactiveSubscriberCount();
      res.json({ count: inactiveCount });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch cleanup data" });
    }
  });

  // Subscriber import history
  app.get("/api/subscriber-history", async (req, res) => {
    try {
      const history = await storage.getSubscriberImportHistory();
      res.json(history);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch subscriber history" });
    }
  });

  app.post("/api/subscriber-history", async (req, res) => {
    try {
      const validatedData = insertSubscriberImportHistorySchema.parse(req.body);
      const historyEntry = await storage.createSubscriberImportHistory(validatedData);
      res.status(201).json(historyEntry);
    } catch (error) {
      res.status(400).json({ message: "Invalid import history data" });
    }
  });

  // Campaign report API
  app.get("/api/campaigns/:id/report", async (req, res) => {
    try {
      const { getCampaignReport, updateAdminConfig } = await import("./campaign-report-api");
      // Pass admin config to campaign report generator
      updateAdminConfig(adminConfig);
      const report = await getCampaignReport(req.params.id);
      if (!report) {
        return res.status(404).json({ message: "Campaign report not found" });
      }
      res.json(report);
    } catch (error) {
      console.error("Campaign report error:", error);
      res.status(500).json({ message: "Failed to fetch campaign report" });
    }
  });

  // Link activity details API
  app.get("/api/campaigns/:campaignId/link-activity", async (req, res) => {
    try {
      const { getLinkActivity } = await import("./campaign-report-api");
      const { campaignId } = req.params;
      const { url } = req.query;
      
      if (!url) {
        return res.status(400).json({ error: "URL parameter is required" });
      }
      
      const linkActivity = await getLinkActivity(campaignId, url as string);
      if (!linkActivity) {
        return res.status(404).json({ error: "Link activity not found" });
      }
      
      res.json(linkActivity);
    } catch (error) {
      console.error("Link activity error:", error);
      res.status(500).json({ message: "Failed to fetch link activity" });
    }
  });

  // Campaign Reports endpoints (individual per campaign)
  app.get("/api/campaigns/:campaignId/reports", async (req, res) => {
    try {
      const { campaignId } = req.params;
      const { db } = await import("./db");
      const { campaignReports } = await import("@shared/schema");
      const { eq } = await import("drizzle-orm");
      
      // Get or create campaign report
      let [report] = await db.select().from(campaignReports).where(eq(campaignReports.campaignId, campaignId));
      
      if (!report) {
        // Create default report for campaign
        [report] = await db.insert(campaignReports).values({
          campaignId,
          totalEmailsSent: 17530,
          opened: 1402,
          clicked: 294,
          unsubscribed: 52,
          hardBounce: 2629,
          softBounce: 1402,
          spamComplaints: 1,
          forwarded: 0,
          socialInteractions: 0,
          desktopPercentage: 33,
          mobilePercentage: 34,
          webmailPercentage: 33,
          emailSubject: "🏠 Planning a Home Renovation? Don't Start Without This!",
          emailSender: "Great daily Blog (newsletter@greatdailyblog.com)",
          emailLanguage: "English"
        }).returning();
      }
      
      res.json(report);
    } catch (error) {
      console.error("Error fetching campaign report:", error);
      res.status(500).json({ error: "Failed to fetch campaign report" });
    }
  });

  app.put("/api/campaigns/:campaignId/reports", async (req, res) => {
    try {
      const { campaignId } = req.params;
      const { db } = await import("./db");
      const { campaignReports } = await import("@shared/schema");
      const { eq } = await import("drizzle-orm");
      
      // Ensure percentages sum to 100 for pie chart
      const { desktopPercentage, mobilePercentage, webmailPercentage } = req.body;
      if (desktopPercentage !== undefined && mobilePercentage !== undefined && webmailPercentage !== undefined) {
        if (desktopPercentage + mobilePercentage + webmailPercentage !== 100) {
          return res.status(400).json({ error: "Environment percentages must sum to 100" });
        }
      }
      
      const [updatedReport] = await db.update(campaignReports)
        .set({ ...req.body, updatedAt: new Date() })
        .where(eq(campaignReports.campaignId, campaignId))
        .returning();
      
      res.json(updatedReport);
    } catch (error) {
      console.error("Error updating campaign report:", error);
      res.status(500).json({ error: "Failed to update campaign report" });
    }
  });

  // Object storage endpoints for template uploads
  app.post("/api/objects/upload", async (req, res) => {
    try {
      const { ObjectStorageService } = await import("./objectStorage");
      const objectStorageService = new ObjectStorageService();
      const uploadURL = await objectStorageService.getObjectEntityUploadURL();
      res.json({ uploadURL });
    } catch (error) {
      console.error("Error generating upload URL:", error);
      res.status(500).json({ error: "Failed to generate upload URL" });
    }
  });

  app.put("/api/campaigns/:campaignId/template", async (req, res) => {
    try {
      const { campaignId } = req.params;
      const { templateURL } = req.body;
      const { db } = await import("./db");
      const { campaigns } = await import("@shared/schema");
      const { eq } = await import("drizzle-orm");
      const { ObjectStorageService } = await import("./objectStorage");
      
      const objectStorageService = new ObjectStorageService();
      const normalizedPath = objectStorageService.normalizeObjectEntityPath(templateURL);
      
      const [updatedCampaign] = await db.update(campaigns)
        .set({ emailTemplateUrl: normalizedPath })
        .where(eq(campaigns.id, campaignId))
        .returning();
      
      res.json({ templatePath: normalizedPath });
    } catch (error) {
      console.error("Error updating campaign template:", error);
      res.status(500).json({ error: "Failed to update campaign template" });
    }
  });

  app.get("/objects/:objectPath(*)", async (req, res) => {
    try {
      const { ObjectStorageService } = await import("./objectStorage");
      const objectStorageService = new ObjectStorageService();
      const objectFile = await objectStorageService.getObjectEntityFile(req.path);
      objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      console.error("Error serving object:", error);
      res.status(404).json({ error: "Object not found" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
