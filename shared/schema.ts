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
});

export const campaigns = pgTable("campaigns", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  subject: text("subject").notNull(),
  type: text("type").notNull().default("regular"), // regular, automation
  status: text("status").notNull().default("draft"), // draft, scheduled, sent
  content: text("content"),
  imageUrl: text("image_url"),
  recipientCount: integer("recipient_count").default(0),
  deliveredCount: integer("delivered_count").default(0),
  openedCount: integer("opened_count").default(0),
  clickedCount: integer("clicked_count").default(0),
  unsubscribedCount: integer("unsubscribed_count").default(0),
  spamCount: integer("spam_count").default(0),
  sentAt: timestamp("sent_at"),
  createdAt: timestamp("created_at").defaultNow(),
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
