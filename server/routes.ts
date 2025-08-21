import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { 
  insertSubscriberSchema, 
  insertCampaignSchema, 
  insertDashboardMetricsSchema,
  insertSubscriberGrowthSchema,
  insertCampaignPerformanceSchema
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Dashboard metrics
  app.get("/api/dashboard/metrics", async (req, res) => {
    try {
      const metrics = await storage.getDashboardMetrics();
      res.json(metrics);
    } catch (error) {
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
      const performance = await storage.getCampaignPerformance();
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
      res.json(subscribers);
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
      const config = await storage.getHeaderConfig();
      res.json(config);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch header configuration" });
    }
  });

  app.put("/api/admin/header-config", async (req, res) => {
    try {
      const config = await storage.updateHeaderConfig(req.body);
      res.json(config);
    } catch (error) {
      res.status(500).json({ message: "Failed to update header configuration" });
    }
  });

  // Campaign report API
  app.get("/api/campaigns/:id/report", async (req, res) => {
    try {
      const { getCampaignReport } = await import("./campaign-report-api");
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

  const httpServer = createServer(app);
  return httpServer;
}
