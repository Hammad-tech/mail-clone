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
  insertSubscriberImportHistorySchema,
  insertFormSchema,
  insertSiteSchema,
  insertAutomationSchema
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
    activeAutomations: 5,
    totalEmails: 2340,
    automationOpenRate: 34.50,
    individualAutomations: [
      {
        id: "automation-1",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop",
        name: "Landing Page for Email Subscribers Workflow",
        status: "Inactive",
        created: "2025-03-27",
        description: "When subscriber completes a form Landing Page for Email Subscribers",
        trigger: "Landing Page for Email Subscribers",
        sent: 2,
        opened: "100%",
        clicked: "100%"
      },
      {
        id: "automation-2",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop",
        name: "Home page Subscriber Form Workflow",
        status: "Inactive",
        created: "2025-03-26",
        description: "When subscriber completes a form Home page Subscriber Form",
        trigger: "Home page Subscriber Form",
        sent: 0,
        opened: "0%",
        clicked: "0%"
      }
    ]
  },
  forms: {
    activeForms: 12,
    formSignups: 890,
    formConversionRate: 12.50,
    individualForms: [
      {
        id: "form-1",
        image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400&h=300&fit=crop",
        title: "Contact Form",
        name: "Contact Form",
        created: "2025-01-05",
        lastRegistration: "2025-01-18",
        subscribers: 234,
        popUps: 45,
        conversion: 5.20,
        status: "Active",
        builtWith: "Nebula",
        enabled: true
      },
      {
        id: "form-2",
        image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400&h=300&fit=crop",
        title: "Exit Intent Popup",
        name: "Exit Intent Popup",
        created: "2025-01-10",
        lastRegistration: "2025-01-19",
        subscribers: 567,
        popUps: 156,
        conversion: 9.00,
        status: "Active",
        builtWith: "Nebula",
        enabled: true
      },
      {
        id: "form-3",
        image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400&h=300&fit=crop",
        title: "Newsletter Signup Form",
        name: "Newsletter Signup Form",
        created: "2025-01-15",
        lastRegistration: "2025-01-20",
        subscribers: 1250,
        popUps: 89,
        conversion: 15.40,
        status: "Active",
        builtWith: "Nebula",
        enabled: true
      }
    ]
  },
  sites: {
    activeSites: 3,
    totalVisitors: 18650,
    siteConversionRate: 6.24,
    individualSites: [
      {
        id: "site-1",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
        title: "About Us Page",
        name: "About Us Page",
        created: "2025-01-05",
        lastRegistration: "2025-01-18",
        subscribed: 234,
        views: 4500,
        conversion: 5.20,
        builtWith: "Website"
      },
      {
        id: "site-2",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop",
        title: "Product Showcase",
        name: "Product Showcase",
        created: "2025-01-10",
        lastRegistration: "2025-01-19",
        subscribed: 567,
        views: 8900,
        conversion: 6.40,
        builtWith: "Website"
      },
      {
        id: "site-3",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop",
        title: "Main Landing Page",
        name: "Main Landing Page",
        created: "2025-01-15",
        lastRegistration: "2025-01-20",
        subscribed: 890,
        views: 12500,
        conversion: 7.10,
        builtWith: "Website"
      }
    ]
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
      console.log('Fetching subscribers with limit:', limit, 'offset:', offset);
      
      const subscribers = await storage.getSubscribers(limit, offset);
      console.log('Raw subscribers from DB:', subscribers);
      
      // Transform data to match frontend expectations
      const transformedData = subscribers.map(subscriber => ({
        id: subscriber.id,
        email: subscriber.email,
        firstName: subscriber.firstName || '',
        lastName: subscriber.lastName || '',
        status: subscriber.status || 'active',
        subscribedAt: subscriber.subscribedAt ? subscriber.subscribedAt.toISOString() : new Date().toISOString(),
        unsubscribedAt: subscriber.unsubscribedAt ? subscriber.unsubscribedAt.toISOString() : null,
        sent: subscriber.sent || 0,
        opens: subscriber.opens || 0,
        clicks: subscriber.clicks || 0,
        location: subscriber.location || ''
      }));

      console.log('Transformed data:', transformedData);
      res.json({ data: transformedData });
    } catch (error) {
      console.error('Error fetching subscribers:', error);
      res.status(500).json({ message: "Failed to fetch subscribers", error: error instanceof Error ? error.message : String(error) });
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

  app.post("/api/subscribers/bulk-upload", async (req, res) => {
    try {
      const { csvData } = req.body;
      
      if (!csvData || typeof csvData !== 'string') {
        return res.status(400).json({ message: "CSV data is required" });
      }

      // Parse CSV data
      const lines = csvData.trim().split('\n');
      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
      
      // Validate required headers
      if (!headers.includes('email')) {
        return res.status(400).json({ message: "CSV must contain an 'email' column" });
      }

      const subscribers = [];
      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(v => v.trim());
        const subscriberData: any = {
          id: crypto.randomUUID(),
          email: '',
          firstName: '',
          lastName: '',
          sent: 0,
          opens: 0,
          clicks: 0,
          location: '',
          subscribedAt: new Date()
        };

        headers.forEach((header, index) => {
          const value = values[index] || '';
          switch (header) {
            case 'email':
              subscriberData.email = value;
              break;
            case 'firstname':
            case 'first_name':
              subscriberData.firstName = value;
              break;
            case 'lastname':
            case 'last_name':
              subscriberData.lastName = value;
              break;
            case 'location':
              subscriberData.location = value;
              break;
            case 'sent':
              subscriberData.sent = parseInt(value) || 0;
              break;
            case 'opens':
              subscriberData.opens = parseInt(value) || 0;
              break;
            case 'clicks':
              subscriberData.clicks = parseInt(value) || 0;
              break;
          }
        });

        if (subscriberData.email) {
          subscribers.push(subscriberData);
        }
      }

      if (subscribers.length === 0) {
        return res.status(400).json({ message: "No valid subscribers found in CSV data" });
      }

      // Bulk insert subscribers
      const createdSubscribers = await storage.createSubscribers(subscribers);
      res.status(201).json({ 
        message: `Successfully imported ${createdSubscribers.length} subscribers`,
        subscribers: createdSubscribers 
      });
    } catch (error) {
      console.error('Bulk upload error:', error);
      res.status(500).json({ message: "Failed to upload subscribers" });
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
          activeAutomations: adminConfig.automations?.activeAutomations || 5,
          totalEmails: adminConfig.automations?.totalEmails || 2340,
          automationOpenRate: adminConfig.automations?.automationOpenRate || 34.50
        },
        forms: {
          activeForms: adminConfig.forms?.activeForms || 12,
          formSignups: adminConfig.forms?.formSignups || 890,
          formConversionRate: adminConfig.forms?.formConversionRate || 12.50
        },
        sites: {
          activeSites: adminConfig.sites?.activeSites || 3,
          totalVisitors: adminConfig.sites?.totalVisitors || 18650,
          siteConversionRate: adminConfig.sites?.siteConversionRate || 6.24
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

  // Forms
  app.get("/api/forms", async (req, res) => {
    if (adminConfig.forms?.individualForms) {
      res.json(adminConfig.forms.individualForms);
    } else {
      try {
        const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
        const offset = req.query.offset ? parseInt(req.query.offset as string) : 0;
        const forms = await storage.getForms(limit, offset);
        res.json(forms);
      } catch (error) {
        res.status(500).json({ message: "Failed to fetch forms" });
      }
    }
  });

  app.get("/api/forms/count", async (req, res) => {
    try {
      const count = await storage.getFormCount();
      res.json({ count });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch form count" });
    }
  });

  app.post("/api/forms", async (req, res) => {
    try {
      const validatedData = insertFormSchema.parse(req.body);
      const form = await storage.createForm(validatedData);
      res.status(201).json(form);
    } catch (error) {
      res.status(400).json({ message: "Invalid form data" });
    }
  });

  app.get("/api/forms/:id", async (req, res) => {
    try {
      const form = await storage.getForm(req.params.id);
      if (!form) {
        return res.status(404).json({ message: "Form not found" });
      }
      res.json(form);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch form" });
    }
  });

  app.put("/api/forms/:id", async (req, res) => {
    try {
      const validatedData = insertFormSchema.partial().parse(req.body);
      const form = await storage.updateForm(req.params.id, validatedData);
      if (!form) {
        return res.status(404).json({ message: "Form not found" });
      }
      res.json(form);
    } catch (error) {
      res.status(400).json({ message: "Invalid form data" });
    }
  });

  app.delete("/api/forms/:id", async (req, res) => {
    try {
      const success = await storage.deleteForm(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Form not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete form" });
    }
  });

  // Sites
  app.get("/api/sites", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const offset = req.query.offset ? parseInt(req.query.offset as string) : 0;
      const sites = await storage.getSites(limit, offset);
      res.json(sites);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch sites" });
    }
  });

  app.get("/api/sites/count", async (req, res) => {
    try {
      const count = await storage.getSiteCount();
      res.json({ count });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch site count" });
    }
  });

  app.post("/api/sites", async (req, res) => {
    try {
      const validatedData = insertSiteSchema.parse(req.body);
      const site = await storage.createSite(validatedData);
      res.status(201).json(site);
    } catch (error) {
      res.status(400).json({ message: "Invalid site data" });
    }
  });

  app.get("/api/sites/:id", async (req, res) => {
    try {
      const site = await storage.getSite(req.params.id);
      if (!site) {
        return res.status(404).json({ message: "Site not found" });
      }
      res.json(site);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch site" });
    }
  });

  app.put("/api/sites/:id", async (req, res) => {
    try {
      const validatedData = insertSiteSchema.partial().parse(req.body);
      const site = await storage.updateSite(req.params.id, validatedData);
      if (!site) {
        return res.status(404).json({ message: "Site not found" });
      }
      res.json(site);
    } catch (error) {
      res.status(400).json({ message: "Invalid site data" });
    }
  });

  app.delete("/api/sites/:id", async (req, res) => {
    try {
      const success = await storage.deleteSite(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Site not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete site" });
    }
  });

  // Automations
  app.get("/api/automations", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const offset = req.query.offset ? parseInt(req.query.offset as string) : 0;
      const automations = await storage.getAutomations(limit, offset);
      res.json(automations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch automations" });
    }
  });

  app.get("/api/automations/count", async (req, res) => {
    try {
      const count = await storage.getAutomationCount();
      res.json({ count });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch automation count" });
    }
  });

  app.post("/api/automations", async (req, res) => {
    try {
      const validatedData = insertAutomationSchema.parse(req.body);
      const automation = await storage.createAutomation(validatedData);
      res.status(201).json(automation);
    } catch (error) {
      res.status(400).json({ message: "Invalid automation data" });
    }
  });

  app.get("/api/automations/:id", async (req, res) => {
    try {
      const automation = await storage.getAutomation(req.params.id);
      if (!automation) {
        return res.status(404).json({ message: "Automation not found" });
      }
      res.json(automation);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch automation" });
    }
  });

  app.put("/api/automations/:id", async (req, res) => {
    try {
      const validatedData = insertAutomationSchema.partial().parse(req.body);
      const automation = await storage.updateAutomation(req.params.id, validatedData);
      if (!automation) {
        return res.status(404).json({ message: "Automation not found" });
      }
      res.json(automation);
    } catch (error) {
      res.status(400).json({ message: "Invalid automation data" });
    }
  });

  app.delete("/api/automations/:id", async (req, res) => {
    try {
      const success = await storage.deleteAutomation(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Automation not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete automation" });
    }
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

  app.put("/api/groups/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertGroupSchema.partial().parse(req.body);
      const group = await storage.updateGroup(id, validatedData);
      if (!group) {
        return res.status(404).json({ message: "Group not found" });
      }
      res.json(group);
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

  app.put("/api/subscriber-stats", async (req, res) => {
    try {
      const updatedStats = await storage.updateSubscriberStats(req.body);
      res.json(updatedStats);
    } catch (error) {
      res.status(500).json({ message: "Failed to update subscriber stats" });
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

  // Link activity details API (removed - using bulk endpoint instead)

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
      
      // Check if report exists first
      let [existingReport] = await db.select().from(campaignReports)
        .where(eq(campaignReports.campaignId, campaignId));
      
      let updatedReport;
      if (existingReport) {
        // Update existing report
        const { id, ...bodyWithoutId } = req.body;
        [updatedReport] = await db.update(campaignReports)
          .set({ ...bodyWithoutId, updatedAt: new Date() })
          .where(eq(campaignReports.campaignId, campaignId))
          .returning();
      } else {
        // Create new report if it doesn't exist
        const { id, ...bodyWithoutId } = req.body;
        [updatedReport] = await db.insert(campaignReports)
          .values({ ...bodyWithoutId, campaignId, updatedAt: new Date() })
          .returning();
      }
      
      res.json(updatedReport);
    } catch (error) {
      console.error("Error updating campaign report:", error);
      res.status(500).json({ error: "Failed to update campaign report" });
    }
  });

  // Update campaign report by report ID (for admin interface)
  app.put("/api/campaign-reports/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { db } = await import("./db");
      const { campaignReports } = await import("@shared/schema");
      const { eq } = await import("drizzle-orm");

      // Ensure percentages sum to 100 for pie charts
      const { 
        desktopPercentage, 
        mobilePercentage, 
        webmailPercentage,
        gmailPercentage,
        outlookPercentage,
        yahooPercentage,
        appleMailPercentage,
        otherClientsPercentage,
        usPercentage,
        ukPercentage,
        canadaPercentage,
        germanyPercentage,
        francePercentage,
        otherCountriesPercentage
      } = req.body;
      
      if (desktopPercentage !== undefined && mobilePercentage !== undefined && webmailPercentage !== undefined) {
        if (desktopPercentage + mobilePercentage + webmailPercentage !== 100) {
          return res.status(400).json({ error: "Environment percentages must sum to 100" });
        }
      }
      
      if (gmailPercentage !== undefined && outlookPercentage !== undefined && yahooPercentage !== undefined && 
          appleMailPercentage !== undefined && otherClientsPercentage !== undefined) {
        if (gmailPercentage + outlookPercentage + yahooPercentage + appleMailPercentage + otherClientsPercentage !== 100) {
          return res.status(400).json({ error: "Email client percentages must sum to 100" });
        }
      }
      
      if (usPercentage !== undefined && ukPercentage !== undefined && canadaPercentage !== undefined && 
          germanyPercentage !== undefined && francePercentage !== undefined && otherCountriesPercentage !== undefined) {
        if (usPercentage + ukPercentage + canadaPercentage + germanyPercentage + francePercentage + otherCountriesPercentage !== 100) {
          return res.status(400).json({ error: "Location percentages must sum to 100" });
        }
      }

      const [updatedReport] = await db.update(campaignReports)
        .set({ ...req.body, updatedAt: new Date() })
        .where(eq(campaignReports.id, id))
        .returning();

      if (!updatedReport) {
        return res.status(404).json({ error: "Campaign report not found" });
      }

      res.json(updatedReport);
    } catch (error) {
      console.error("Error updating campaign report:", error);
      res.status(500).json({ error: "Failed to update campaign report" });
    }
  });

  // Get all campaign reports (for admin interface)
  app.get("/api/campaign-reports", async (req, res) => {
    try {
      const { db } = await import("./db");
      const { campaignReports } = await import("@shared/schema");
      
      const reports = await db.select().from(campaignReports);
      res.json(reports);
    } catch (error) {
      console.error("Error fetching campaign reports:", error);
      res.status(500).json({ error: "Failed to fetch campaign reports" });
    }
  });



  app.post("/api/campaigns/:campaignId/subscriber-activity", async (req, res) => {
    try {
      const { campaignId } = req.params;
      const { db } = await import("./db");
      const { campaignSubscriberActivity } = await import("@shared/schema");

      const [newActivity] = await db.insert(campaignSubscriberActivity)
        .values({ ...req.body, campaignId })
        .returning();
      res.json(newActivity);
    } catch (error) {
      console.error("Error creating subscriber activity:", error);
      res.status(500).json({ error: "Failed to create subscriber activity" });
    }
  });

  app.put("/api/campaigns/:campaignId/subscriber-activity/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { db } = await import("./db");
      const { campaignSubscriberActivity } = await import("@shared/schema");
      const { eq } = await import("drizzle-orm");

      const [updatedActivity] = await db.update(campaignSubscriberActivity)
        .set({ ...req.body, updatedAt: new Date() })
        .where(eq(campaignSubscriberActivity.id, id))
        .returning();
      res.json(updatedActivity);
    } catch (error) {
      console.error("Error updating subscriber activity:", error);
      res.status(500).json({ error: "Failed to update subscriber activity" });
    }
  });

  // Campaign Link Activity endpoints (removed duplicate - using bulk endpoint below)

  app.post("/api/campaigns/:campaignId/link-activity", async (req, res) => {
    try {
      const { campaignId } = req.params;
      const { db } = await import("./db");
      const { campaignLinkActivity } = await import("@shared/schema");

      const [newActivity] = await db.insert(campaignLinkActivity)
        .values({ ...req.body, campaignId })
        .returning();
      res.json(newActivity);
    } catch (error) {
      console.error("Error creating link activity:", error);
      res.status(500).json({ error: "Failed to create link activity" });
    }
  });

  app.put("/api/campaigns/:campaignId/link-activity/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { db } = await import("./db");
      const { campaignLinkActivity } = await import("@shared/schema");
      const { eq } = await import("drizzle-orm");

      const [updatedActivity] = await db.update(campaignLinkActivity)
        .set({ ...req.body, updatedAt: new Date() })
        .where(eq(campaignLinkActivity.id, id))
        .returning();
      res.json(updatedActivity);
    } catch (error) {
      console.error("Error updating link activity:", error);
      res.status(500).json({ error: "Failed to update link activity" });
    }
  });

  // Update template image for campaign report
  app.put("/api/campaigns/:campaignId/template-image", async (req, res) => {
    try {
      const { campaignId } = req.params;
      const { templateImageUrl } = req.body;
      const { db } = await import("./db");
      const { campaignReports } = await import("@shared/schema");
      const { eq } = await import("drizzle-orm");

      const [updatedReport] = await db.update(campaignReports)
        .set({ templateImageUrl, updatedAt: new Date() })
        .where(eq(campaignReports.campaignId, campaignId))
        .returning();
      res.json(updatedReport);
    } catch (error) {
      console.error("Error updating template image:", error);
      res.status(500).json({ error: "Failed to update template image" });
    }
  });

  // Update campaign image
  app.put("/api/campaigns/:campaignId/image", async (req, res) => {
    try {
      const { campaignId } = req.params;
      const { imageURL } = req.body;
      const { db } = await import("./db");
      const { campaigns } = await import("@shared/schema");
      const { eq } = await import("drizzle-orm");
      const { ObjectStorageService } = await import("./objectStorage");
      
      const objectStorageService = new ObjectStorageService();
      const normalizedPath = objectStorageService.normalizeObjectEntityPath(imageURL);
      
      const [updatedCampaign] = await db.update(campaigns)
        .set({ imageUrl: normalizedPath })
        .where(eq(campaigns.id, campaignId))
        .returning();
      
      res.json({ imagePath: normalizedPath });
    } catch (error) {
      console.error("Error updating campaign image:", error);
      res.status(500).json({ error: "Failed to update campaign image" });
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

  // Get subscriber activity for a campaign (bulk)
  app.get("/api/campaigns/:campaignId/subscriber-activity", async (req, res) => {
    try {
      const { campaignId } = req.params;
      const { db } = await import("./db");
      const { campaignSubscriberActivity } = await import("@shared/schema");
      const { eq } = await import("drizzle-orm");

      const activities = await db.select()
        .from(campaignSubscriberActivity)
        .where(eq(campaignSubscriberActivity.campaignId, campaignId));
      
      res.json(activities);
    } catch (error) {
      console.error("Error fetching subscriber activity:", error);
      res.status(500).json({ error: "Failed to fetch subscriber activity" });
    }
  });

  // Update subscriber activity for a campaign (bulk)
  app.put("/api/campaigns/:campaignId/subscriber-activity", async (req, res) => {
    const { campaignId } = req.params;
    const { subscribers } = req.body;
    
    if (!subscribers || !Array.isArray(subscribers)) {
      return res.status(400).json({ error: "Invalid subscribers data" });
    }

    const { db } = await import("./db");
    const { campaignSubscriberActivity, subscribers: subscribersTable } = await import("@shared/schema");
    const { eq, and } = await import("drizzle-orm");

    try {
      await db.transaction(async (tx) => {
        // Delete existing activities for this campaign
        await tx.delete(campaignSubscriberActivity)
          .where(eq(campaignSubscriberActivity.campaignId, campaignId));

        if (subscribers.length === 0) {
          return; // No subscribers to process
        }

        // Process each subscriber
        for (const sub of subscribers) {
          if (!sub.email) continue;

          // Try to find existing subscriber
          const [existingSubscriber] = await tx
            .select()
            .from(subscribersTable)
            .where(eq(subscribersTable.email, sub.email))
            .limit(1);

          let subscriberId: string;
          
          if (existingSubscriber) {
            // Use existing subscriber ID
            subscriberId = existingSubscriber.id;
          } else {
            // Create new subscriber if not found
            const [newSubscriber] = await tx
              .insert(subscribersTable)
              .values({
                email: sub.email,
                firstName: sub.name ? sub.name.split(' ')[0] : null,
                lastName: sub.name && sub.name.split(' ').length > 1 ? sub.name.split(' ').slice(1).join(' ') : null,
                status: 'active',
                subscribedAt: new Date()
              })
              .returning({ id: subscribersTable.id });
              
            if (!newSubscriber) {
              throw new Error('Failed to create subscriber');
            }
            subscriberId = newSubscriber.id;
          }

          // Insert activity
          await tx.insert(campaignSubscriberActivity).values({
            campaignId,
            subscriberId,
            email: sub.email,
            opens: sub.opens || 0,
            clicks: sub.clicks || 0,
            createdAt: new Date(),
            updatedAt: new Date()
          });
        }
      });

      res.json({ message: "Subscriber activity updated successfully", count: subscribers.length });
    } catch (error) {
      console.error("Error updating subscriber activity:", error);
      res.status(500).json({ error: "Failed to update subscriber activity" });
    }
  });

  // Get link activity for a campaign (bulk)
  app.get("/api/campaigns/:campaignId/link-activity", async (req, res) => {
    try {
      const { campaignId } = req.params;
      const { db } = await import("./db");
      const { campaignLinkActivity } = await import("@shared/schema");
      const { eq } = await import("drizzle-orm");

      const activities = await db.select()
        .from(campaignLinkActivity)
        .where(eq(campaignLinkActivity.campaignId, campaignId));
      
      // Transform the data to match frontend expectations
      const transformedActivities = activities.map(activity => ({
        label: activity.linkLabel,
        url: activity.linkUrl,
        uniqueClicks: activity.uniqueClicks,
        totalClicks: activity.totalClicks
      }));
      
      res.json(transformedActivities);
    } catch (error) {
      console.error("Error fetching link activity:", error);
      res.status(500).json({ error: "Failed to fetch link activity" });
    }
  });

  // Update link activity for a campaign (bulk)
  app.put("/api/campaigns/:campaignId/link-activity", async (req, res) => {
    try {
      const { campaignId } = req.params;
      const { links } = req.body;
      const { db } = await import("./db");
      const { campaignLinkActivity } = await import("@shared/schema");
      const { eq } = await import("drizzle-orm");

      // Delete existing link activities for this campaign
      await db.delete(campaignLinkActivity)
        .where(eq(campaignLinkActivity.campaignId, campaignId));

      // Insert new link activities
      if (links && links.length > 0) {
        const linksToInsert = links.map((link: any) => ({
          campaignId,
          linkLabel: link.label,
          linkUrl: link.url,
          uniqueClicks: link.uniqueClicks,
          totalClicks: link.totalClicks,
          createdAt: new Date(),
          updatedAt: new Date()
        }));

        await db.insert(campaignLinkActivity).values(linksToInsert);
      }

      res.json({ message: "Link activity updated successfully", count: links?.length || 0 });
    } catch (error) {
      console.error("Error updating link activity:", error);
      res.status(500).json({ error: "Failed to update link activity" });
    }
  });

  // Migration endpoint to add missing columns to subscribers table
  app.post("/api/migrate/subscribers-add-fields", async (req, res) => {
    try {
      const { db } = await import("./db");
      const { sql } = await import("drizzle-orm");
      
      console.log("Adding missing fields to subscribers table...");

      // Add sent column
      await db.execute(sql`
        ALTER TABLE subscribers 
        ADD COLUMN IF NOT EXISTS sent INTEGER DEFAULT 0
      `);

      // Add opens column
      await db.execute(sql`
        ALTER TABLE subscribers 
        ADD COLUMN IF NOT EXISTS opens INTEGER DEFAULT 0
      `);

      // Add clicks column
      await db.execute(sql`
        ALTER TABLE subscribers 
        ADD COLUMN IF NOT EXISTS clicks INTEGER DEFAULT 0
      `);

      // Add location column
      await db.execute(sql`
        ALTER TABLE subscribers 
        ADD COLUMN IF NOT EXISTS location TEXT
      `);

      console.log("✅ Successfully added missing fields to subscribers table");
      res.json({ message: "Migration completed successfully" });
    } catch (error) {
      console.error("❌ Error adding fields to subscribers table:", error);
      res.status(500).json({ message: "Migration failed", error: error instanceof Error ? error.message : String(error) });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
