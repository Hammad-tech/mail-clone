import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, decimal, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const subscribers = pgTable("subscribers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  status: text("status").notNull().default("active"), // active, unsubscribed
  subscribedAt: timestamp("subscribed_at").defaultNow(),
  unsubscribedAt: timestamp("unsubscribed_at"),
  sent: integer("sent").default(0),
  opens: integer("opens").default(0),
  clicks: integer("clicks").default(0),
  location: text("location"),
});

export const campaigns = pgTable("campaigns", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  subject: text("subject").notNull(),
  type: text("type").notNull().default("regular"), // regular, automation
  status: text("status").notNull().default("draft"), // draft, scheduled, sent
  content: text("content"),
  imageUrl: text("image_url"),
  emailTemplateUrl: text("email_template_url"), // For uploaded email template
  recipientCount: integer("recipient_count").default(0),
  deliveredCount: integer("delivered_count").default(0),
  openedCount: integer("opened_count").default(0),
  clickedCount: integer("clicked_count").default(0),
  unsubscribedCount: integer("unsubscribed_count").default(0),
  spamCount: integer("spam_count").default(0),
  sentAt: timestamp("sent_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Individual campaign reports data
export const campaignReports = pgTable("campaign_reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  campaignId: varchar("campaign_id").notNull().references(() => campaigns.id),
  // Overview metrics
  totalEmailsSent: integer("total_emails_sent").default(0),
  opened: integer("opened").default(0),
  clicked: integer("clicked").default(0),
  unsubscribed: integer("unsubscribed").default(0),
  hardBounce: integer("hard_bounce").default(0),
  softBounce: integer("soft_bounce").default(0),
  spamComplaints: integer("spam_complaints").default(0),
  forwarded: integer("forwarded").default(0),
  socialInteractions: integer("social_interactions").default(0),
  // Reading environment percentages (must sum to 100)
  desktopPercentage: integer("desktop_percentage").default(33),
  mobilePercentage: integer("mobile_percentage").default(34),
  webmailPercentage: integer("webmail_percentage").default(33),
  // Top Email Clients percentages (must sum to 100)
  gmailPercentage: integer("gmail_percentage").default(0),
  outlookPercentage: integer("outlook_percentage").default(0),
  yahooPercentage: integer("yahoo_percentage").default(0),
  appleMailPercentage: integer("apple_mail_percentage").default(0),
  otherClientsPercentage: integer("other_clients_percentage").default(0),
  // Subscriber Activity
  activeSubscribers: integer("active_subscribers").default(0),
  inactiveSubscribers: integer("inactive_subscribers").default(0),
  newSubscribers: integer("new_subscribers").default(0),
  // Location Data percentages (must sum to 100)
  usPercentage: integer("us_percentage").default(0),
  ukPercentage: integer("uk_percentage").default(0),
  canadaPercentage: integer("canada_percentage").default(0),
  germanyPercentage: integer("germany_percentage").default(0),
  francePercentage: integer("france_percentage").default(0),
  otherCountriesPercentage: integer("other_countries_percentage").default(0),
  // Email details
  emailSubject: text("email_subject"),
  emailSender: text("email_sender"),
  emailLanguage: text("email_language").default("English"),
  // Template image
  templateImageUrl: text("template_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const dashboardMetrics = pgTable("dashboard_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  totalSubscribers: integer("total_subscribers").default(0),
  newSubscribersToday: integer("new_subscribers_today").default(0),
  newSubscribersThisMonth: integer("new_subscribers_this_month").default(0),
  unsubscribedThisMonth: integer("unsubscribed_this_month").default(0),
  activeAutomations: integer("active_automations").default(0),
  subscribersInQueue: integer("subscribers_in_queue").default(0),
  completedAutomations: integer("completed_automations").default(0),
  automationEmailsSent: integer("automation_emails_sent").default(0),
  automationUnsubscribed: integer("automation_unsubscribed").default(0),
  activeForms: integer("active_forms").default(0),
  formSignups: integer("form_signups").default(0),
  formConversionRate: decimal("form_conversion_rate", { precision: 5, scale: 2 }).default("0.00"),
  publishedSites: integer("published_sites").default(0),
  siteSignups: integer("site_signups").default(0),
  siteConversionRate: decimal("site_conversion_rate", { precision: 5, scale: 2 }).default("0.00"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const subscriberGrowth = pgTable("subscriber_growth", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: text("date").notNull(),
  count: integer("count").notNull().default(0),
});

export const campaignPerformance = pgTable("campaign_performance", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  period: text("period").notNull(), // March, April, 2024
  campaignCount: integer("campaign_count").default(0),
  emailCount: integer("email_count").default(0),
  sentRate: decimal("sent_rate", { precision: 5, scale: 2 }).default("0.00"),
  openRate: decimal("open_rate", { precision: 5, scale: 2 }).default("0.00"),
  clickRate: decimal("click_rate", { precision: 5, scale: 2 }).default("0.00"),
  unsubscribeRate: decimal("unsubscribe_rate", { precision: 5, scale: 2 }).default("0.00"),
  spamRate: decimal("spam_rate", { precision: 5, scale: 2 }).default("0.00"),
});

export const segments = pgTable("segments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  subscriberCount: integer("subscriber_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const groups = pgTable("groups", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  subscriberCount: integer("subscriber_count").default(0),
  openRate: decimal("open_rate", { precision: 5, scale: 2 }).default("0.00"),
  clickRate: decimal("click_rate", { precision: 5, scale: 2 }).default("0.00"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const subscriberFields = pgTable("subscriber_fields", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull().default("TEXT"), // TEXT, NUMBER, DATE
  tag: text("tag").notNull(),
  required: boolean("required").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const subscriberStats = pgTable("subscriber_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  avgOpenRate: decimal("avg_open_rate", { precision: 5, scale: 2 }).default("0.00"),
  avgClickRate: decimal("avg_click_rate", { precision: 5, scale: 2 }).default("0.00"),
  newSubscribersMonth: integer("new_subscribers_month").default(0),
  avgUnsubscribes: integer("avg_unsubscribes").default(0),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const subscriberActivity = pgTable("subscriber_activity", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  subscriberId: varchar("subscriber_id").notNull(),
  campaignId: varchar("campaign_id"),
  type: text("type").notNull(), // sent, opened, clicked, unsubscribed
  timestamp: timestamp("timestamp").defaultNow(),
  location: text("location"),
});

export const subscriberImportHistory = pgTable("subscriber_import_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fileName: text("file_name").notNull(),
  totalSubscribers: integer("total_subscribers").default(0),
  subscribersAdded: integer("subscribers_added").default(0),
  importedAt: timestamp("imported_at").defaultNow(),
});

export const emailDomainStats = pgTable("email_domain_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  domain: text("domain").notNull(),
  count: integer("count").default(0),
  percentage: decimal("percentage", { precision: 5, scale: 2 }).default("0.00"),
});

export const emailClientStats = pgTable("email_client_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  client: text("client").notNull(),
  count: integer("count").default(0),
  percentage: decimal("percentage", { precision: 5, scale: 2 }).default("0.00"),
});

export const readingEnvironmentStats = pgTable("reading_environment_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  environment: text("environment").notNull(), // Webmail, Desktop, Mobile
  percentage: decimal("percentage", { precision: 5, scale: 2 }).default("0.00"),
});

export const subscriberEngagementStats = pgTable("subscriber_engagement_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  engagementLevel: text("engagement_level").notNull(), // Read never, Read sometimes, Read often
  percentage: decimal("percentage", { precision: 5, scale: 2 }).default("0.00"),
});

// New tables for admin management
export const forms = pgTable("forms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  image: text("image"), // Base64 or URL
  created: timestamp("created").defaultNow(),
  lastRegistration: timestamp("last_registration"),
  subscribers: integer("subscribers").default(0),
  popUps: integer("pop_ups").default(0),
  conversion: decimal("conversion", { precision: 5, scale: 2 }).default("0.00"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const sites = pgTable("sites", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  image: text("image"), // Base64 or URL
  created: timestamp("created").defaultNow(),
  lastRegistration: timestamp("last_registration"),
  subscribed: integer("subscribed").default(0),
  views: integer("views").default(0),
  conversion: decimal("conversion", { precision: 5, scale: 2 }).default("0.00"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const automations = pgTable("automations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  image: text("image"), // Base64 or URL
  created: timestamp("created").defaultNow(),
  sent: integer("sent").default(0),
  opened: integer("opened").default(0),
  clicked: integer("clicked").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Campaign Subscriber Activity - for individual subscriber tracking per campaign
export const campaignSubscriberActivity = pgTable("campaign_subscriber_activity", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  campaignId: varchar("campaign_id").notNull().references(() => campaigns.id),
  subscriberId: varchar("subscriber_id").notNull().references(() => subscribers.id),
  email: text("email").notNull(), // Store email for easy access
  opens: integer("opens").default(0),
  clicks: integer("clicks").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Campaign Link Activity - for individual link tracking per campaign
export const campaignLinkActivity = pgTable("campaign_link_activity", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  campaignId: varchar("campaign_id").notNull().references(() => campaigns.id),
  linkUrl: text("link_url").notNull(),
  linkLabel: text("link_label").notNull(),
  uniqueClicks: integer("unique_clicks").default(0),
  totalClicks: integer("total_clicks").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertSubscriberSchema = createInsertSchema(subscribers).omit({
  id: true,
  subscribedAt: true,
});

export const insertCampaignSchema = createInsertSchema(campaigns).omit({
  id: true,
  createdAt: true,
});

export const insertDashboardMetricsSchema = createInsertSchema(dashboardMetrics).omit({
  id: true,
  updatedAt: true,
});

export const insertSubscriberGrowthSchema = createInsertSchema(subscriberGrowth).omit({
  id: true,
});

export const insertCampaignPerformanceSchema = createInsertSchema(campaignPerformance).omit({
  id: true,
});

export const insertSegmentSchema = createInsertSchema(segments).omit({
  id: true,
  createdAt: true,
});

export const insertGroupSchema = createInsertSchema(groups).omit({
  id: true,
  createdAt: true,
});

export const insertSubscriberFieldSchema = createInsertSchema(subscriberFields).omit({
  id: true,
  createdAt: true,
});

export const insertSubscriberStatsSchema = createInsertSchema(subscriberStats).omit({
  id: true,
  updatedAt: true,
});

export const insertSubscriberActivitySchema = createInsertSchema(subscriberActivity).omit({
  id: true,
  timestamp: true,
});

export const insertSubscriberImportHistorySchema = createInsertSchema(subscriberImportHistory).omit({
  id: true,
  importedAt: true,
});

export const insertEmailDomainStatsSchema = createInsertSchema(emailDomainStats).omit({
  id: true,
});

export const insertEmailClientStatsSchema = createInsertSchema(emailClientStats).omit({
  id: true,
});

export const insertReadingEnvironmentStatsSchema = createInsertSchema(readingEnvironmentStats).omit({
  id: true,
});

export const insertSubscriberEngagementStatsSchema = createInsertSchema(subscriberEngagementStats).omit({
  id: true,
});

// New insert schemas for admin management
export const insertFormSchema = createInsertSchema(forms).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSiteSchema = createInsertSchema(sites).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAutomationSchema = createInsertSchema(automations).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Subscriber = typeof subscribers.$inferSelect;
export type InsertSubscriber = z.infer<typeof insertSubscriberSchema>;

export type Campaign = typeof campaigns.$inferSelect;
export type InsertCampaign = z.infer<typeof insertCampaignSchema>;

export type DashboardMetrics = typeof dashboardMetrics.$inferSelect;
export type InsertDashboardMetrics = z.infer<typeof insertDashboardMetricsSchema>;

export type SubscriberGrowth = typeof subscriberGrowth.$inferSelect;
export type InsertSubscriberGrowth = z.infer<typeof insertSubscriberGrowthSchema>;

export type CampaignPerformance = typeof campaignPerformance.$inferSelect;
export type InsertCampaignPerformance = z.infer<typeof insertCampaignPerformanceSchema>;

export type Segment = typeof segments.$inferSelect;
export type InsertSegment = z.infer<typeof insertSegmentSchema>;

export type Group = typeof groups.$inferSelect;
export type InsertGroup = z.infer<typeof insertGroupSchema>;

export type SubscriberField = typeof subscriberFields.$inferSelect;
export type InsertSubscriberField = z.infer<typeof insertSubscriberFieldSchema>;

export type SubscriberStats = typeof subscriberStats.$inferSelect;
export type InsertSubscriberStats = z.infer<typeof insertSubscriberStatsSchema>;

export type SubscriberActivity = typeof subscriberActivity.$inferSelect;
export type InsertSubscriberActivity = z.infer<typeof insertSubscriberActivitySchema>;

export type SubscriberImportHistory = typeof subscriberImportHistory.$inferSelect;
export type InsertSubscriberImportHistory = z.infer<typeof insertSubscriberImportHistorySchema>;

export type EmailDomainStats = typeof emailDomainStats.$inferSelect;
export type InsertEmailDomainStats = z.infer<typeof insertEmailDomainStatsSchema>;

export type EmailClientStats = typeof emailClientStats.$inferSelect;
export type InsertEmailClientStats = z.infer<typeof insertEmailClientStatsSchema>;

export type ReadingEnvironmentStats = typeof readingEnvironmentStats.$inferSelect;
export type InsertReadingEnvironmentStats = z.infer<typeof insertReadingEnvironmentStatsSchema>;

export type SubscriberEngagementStats = typeof subscriberEngagementStats.$inferSelect;
export type InsertSubscriberEngagementStats = z.infer<typeof insertSubscriberEngagementStatsSchema>;

// New types for admin management
export type Form = typeof forms.$inferSelect;
export type InsertForm = z.infer<typeof insertFormSchema>;

export type Site = typeof sites.$inferSelect;
export type InsertSite = z.infer<typeof insertSiteSchema>;

export type Automation = typeof automations.$inferSelect;
export type InsertAutomation = z.infer<typeof insertAutomationSchema>;
