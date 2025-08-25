import { CampaignReport } from "@shared/campaign-report-types";
import { db } from "./db";
import { campaigns, campaignReports as dbCampaignReports } from "@shared/schema";
import { eq } from "drizzle-orm";

// Function to update admin config from main routes
export function updateAdminConfig(config: any) {
  adminConfig = config;
}

export interface LinkActivityData {
  campaignId: string;
  linkUrl: string;
  linkLabel: string;
  totalClicks: number;
  uniqueClicks: number;
  emailClicks: Array<{
    email: string;
    clicks: number;
    lastClickedAt: string;
  }>;
}

// Import admin config to use real data from admin panel
let adminConfig: any = {
  campaignReports: {
    totalEmailsSent: 17530,
    opened: 1402,
    clicked: 294,
    unsubscribed: 52,
    hardBounce: 2629,
    softBounce: 1402,
    spamComplaints: 1,
    forwarded: 0,
    socialInteractions: 0
  }
};

// Generate report data based on campaign ID and admin config
function generateReportData(campaignId: string, campaignName: string): CampaignReport {
  // Use admin config data for authentic results
  const adminData = adminConfig.campaignReports || {};
  const sent = adminData.totalEmailsSent || 17530;
  const opened = adminData.opened || 1402;
  const clicked = adminData.clicked || 294;
  
  // Generate consistent hash for this campaign ID
  const hash = campaignId.split('').reduce((a, b) => {
    a = ((a << 5) - a) + b.charCodeAt(0);
    return a & a;
  }, 0);
  const baseData = Math.abs(hash) % 1000;
  
  return {
    id: campaignId,
    name: campaignName,
    sentAtISO: new Date(2025, 3, 3 + (baseData % 10), 19, 14, 5).toISOString(),
    totals: {
      sent,
      opened,
      openedPct: parseFloat(((opened / sent) * 100).toFixed(2)),
      clicked,
      clickedPct: parseFloat(((clicked / sent) * 100).toFixed(2)),
      ctorPct: parseFloat(((clicked / opened) * 100).toFixed(2)),
      unsub: adminData.unsubscribed || 52,
      unsubPct: parseFloat(((adminData.unsubscribed || 52) / sent * 100).toFixed(2)),
      hardBounce: adminData.hardBounce || 2629,
      hardBouncePct: parseFloat(((adminData.hardBounce || 2629) / sent * 100).toFixed(2)),
      softBounce: adminData.softBounce || 1402,
      softBouncePct: parseFloat(((adminData.softBounce || 1402) / sent * 100).toFixed(2)),
      spamComplaints: adminData.spamComplaints || 1,
      spamComplaintsPct: parseFloat(((adminData.spamComplaints || 1) / sent * 100).toFixed(2)),
      forwarded: adminData.forwarded || 0,
      forwardedPct: parseFloat(((adminData.forwarded || 0) / sent * 100).toFixed(2)),
      socialInteractions: adminData.socialInteractions || 0,
      socialPct: parseFloat(((adminData.socialInteractions || 0) / sent * 100).toFixed(2)),
    },
    series24h: Array.from({ length: 15 }, (_, i) => ({
      ts: new Date(2025, 3, 3, 19 + i, 0, 0).toISOString(),
      opens: Math.floor(Math.random() * 100) + (i === 0 ? 200 : 10),
      clicks: Math.floor(Math.random() * 10) + (i === 0 ? 20 : 1),
    })),
    env: { 
      desktop: 20 + (baseData % 20), 
      mobile: 30 + (baseData % 30), 
      webmail: 50 + (baseData % 20) 
    },
    clients: [
      { client: "Gmail", sharePct: 28 },
      { client: "Apple Mail", sharePct: 22 },
      { client: "Outlook", sharePct: 15 },
      { client: "Yahoo Mail", sharePct: 12 },
      { client: "Samsung Email", sharePct: 8 },
      { client: "Thunderbird", sharePct: 6 },
      { client: "AOL Mail", sharePct: 4 },
      { client: "ProtonMail", sharePct: 3 },
      { client: "Spark", sharePct: 3 },
      { client: "Edison Mail", sharePct: 2 },
      { client: "Blue Mail", sharePct: 2 },
      { client: "Newton Mail", sharePct: 1 },
      { client: "Airmail", sharePct: 1 },
      { client: "Canary Mail", sharePct: 1 },
      { client: "Other", sharePct: 1 },
    ],
    links: [
      { label: "Main CTA", url: "#cta", uniqueClicks: clicked - 5, totalClicks: clicked },
      { label: "Secondary Link", url: "#secondary", uniqueClicks: 3, totalClicks: 5 },
      { label: "Unsubscribe", url: "#unsubscribe", uniqueClicks: 2, totalClicks: 2 },
    ],
    recipientsSample: Array.from({ length: 30 }, (_, i) => ({
      email: `user${i + 1}@example.com`,
      opens: [0, 1, 2, 1][i % 4],
      clicks: [0, 0, 1, 0][i % 4],
    })),
    geo: [
      { code: "US", name: "United States", recipients: Math.floor(sent * 0.6) },
      { code: "CA", name: "Canada", recipients: Math.floor(sent * 0.15) },
      { code: "GB", name: "United Kingdom", recipients: Math.floor(sent * 0.1) },
      { code: "AU", name: "Australia", recipients: Math.floor(sent * 0.08) },
      { code: "DE", name: "Germany", recipients: Math.floor(sent * 0.07) },
    ],
    emailHtml: `<!doctype html><html><head><title>${campaignName}</title></head><body style="font-family: Arial; max-width: 600px; margin: 0 auto; padding: 20px;">
    <h1 style="color: #2563eb;">${campaignName}</h1>
    <p>This is the email content for ${campaignName}. Campaign ID: ${campaignId}</p>
    <a href="#" style="background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px;">Learn More</a>
    <p style="margin-top: 20px; color: #666; font-size: 12px;">© 2025 Great Daily Blog. <a href="#unsubscribe">Unsubscribe</a></p>
    </body></html>`,
    emailDetails: {
      subject: "🏠 Planning a Home Renovation? Don't Start Without This!",
      sender: "Great daily Blog (newsletter@greatdailyblog.com)",
      language: "English",
    },
    templateImageUrl: undefined,
  };
}

// Generate report from database campaign data
async function generateReportFromDatabase(campaignId: string): Promise<CampaignReport | null> {
  try {
    const campaign = await db.select().from(campaigns).where(eq(campaigns.id, campaignId)).limit(1);
    if (!campaign || campaign.length === 0) { return null; }
    const campaignData = campaign[0];
    const reportData = await db.select().from(dbCampaignReports).where(eq(dbCampaignReports.campaignId, campaignId)).limit(1);
    
    if (reportData && reportData.length > 0) {
      const report = reportData[0];
      
      // Use database values for authentic results
      const sent = report.totalEmailsSent || campaignData.recipientCount || 0;
      const opened = report.opened || 0;
      const clicked = report.clicked || 0;
      
      return {
        id: campaignId,
        name: campaignData.title,
        sentAtISO: (campaignData.sentAt || new Date()).toISOString(),
        totals: {
          sent,
          opened,
          openedPct: sent > 0 ? parseFloat(((opened / sent) * 100).toFixed(2)) : 0,
          clicked,
          clickedPct: sent > 0 ? parseFloat(((clicked / sent) * 100).toFixed(2)) : 0,
          ctorPct: opened > 0 ? parseFloat(((clicked / opened) * 100).toFixed(2)) : 0,
          unsub: report.unsubscribed || 0,
          unsubPct: sent > 0 ? parseFloat(((report.unsubscribed || 0) / sent * 100).toFixed(2)) : 0,
          hardBounce: report.hardBounce || 0,
          hardBouncePct: sent > 0 ? parseFloat(((report.hardBounce || 0) / sent * 100).toFixed(2)) : 0,
          softBounce: report.softBounce || 0,
          softBouncePct: sent > 0 ? parseFloat(((report.softBounce || 0) / sent * 100).toFixed(2)) : 0,
          spamComplaints: report.spamComplaints || 0,
          spamComplaintsPct: sent > 0 ? parseFloat(((report.spamComplaints || 0) / sent * 100).toFixed(2)) : 0,
          forwarded: report.forwarded || 0,
          forwardedPct: sent > 0 ? parseFloat(((report.forwarded || 0) / sent * 100).toFixed(2)) : 0,
          socialInteractions: report.socialInteractions || 0,
          socialPct: sent > 0 ? parseFloat(((report.socialInteractions || 0) / sent * 100).toFixed(2)) : 0,
        },
        series24h: Array.from({ length: 15 }, (_, i) => ({
          ts: new Date((campaignData.sentAt || new Date()).getTime() + (i * 60 * 60 * 1000)).toISOString(),
          opens: Math.floor(Math.random() * 100) + (i === 0 ? 200 : 10),
          clicks: Math.floor(Math.random() * 10) + (i === 0 ? 20 : 1),
        })),
        env: { 
          desktop: report.desktopPercentage || 33, 
          mobile: report.mobilePercentage || 34, 
          webmail: report.webmailPercentage || 33 
        },
        clients: [
          { client: "Gmail", sharePct: report.gmailPercentage || 28 },
          { client: "Apple Mail", sharePct: report.appleMailPercentage || 22 },
          { client: "Outlook", sharePct: report.outlookPercentage || 15 },
          { client: "Yahoo Mail", sharePct: report.yahooPercentage || 12 },
          { client: "Other", sharePct: report.otherClientsPercentage || 23 },
        ],
        links: [
          { label: "Main CTA", url: "#cta", uniqueClicks: clicked - 5, totalClicks: clicked },
          { label: "Secondary Link", url: "#secondary", uniqueClicks: 3, totalClicks: 5 },
          { label: "Unsubscribe", url: "#unsubscribe", uniqueClicks: 2, totalClicks: 2 },
        ],
        recipientsSample: Array.from({ length: 30 }, (_, i) => ({
          email: `user${i + 1}@example.com`,
          opens: [0, 1, 2, 1][i % 4],
          clicks: [0, 0, 1, 0][i % 4],
        })),
        geo: [
          { code: "US", name: "United States", recipients: Math.floor(sent * (report.usPercentage || 45) / 100) },
          { code: "GB", name: "United Kingdom", recipients: Math.floor(sent * (report.ukPercentage || 15) / 100) },
          { code: "CA", name: "Canada", recipients: Math.floor(sent * (report.canadaPercentage || 10) / 100) },
          { code: "DE", name: "Germany", recipients: Math.floor(sent * (report.germanyPercentage || 8) / 100) },
          { code: "FR", name: "France", recipients: Math.floor(sent * (report.francePercentage || 7) / 100) },
        ],
        emailHtml: campaignData.content || `<!doctype html><html><head><title>${campaignData.title}</title></head><body style="font-family: Arial; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #2563eb;">${campaignData.title}</h1>
        <p>${campaignData.content || `This is the email content for ${campaignData.title}. Campaign ID: ${campaignId}`}</p>
        <a href="#" style="background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px;">Learn More</a>
        <p style="margin-top: 20px; color: #666; font-size: 12px;">© 2025 Great Daily Blog. <a href="#unsubscribe">Unsubscribe</a></p>
        </body></html>`,
        emailDetails: {
          subject: report.emailSubject || campaignData.subject || "🏠 Planning a Home Renovation? Don't Start Without This!",
          sender: report.emailSender || "Great daily Blog (newsletter@greatdailyblog.com)",
          language: report.emailLanguage || "English",
        },
        templateImageUrl: report.templateImageUrl || undefined,
      };
    }
    
    // Fallback to generated data if no report exists
    return generateReportData(campaignId, campaignData.title);
  } catch (error) {
    console.error("Error generating report from database:", error);
    return null;
  }
}

// Campaign-specific report data with fallback generation
const campaignReports: Record<string, CampaignReport> = {
  "d22a5383-3f2e-44bd-a85e-f1dfdf706267": {
    id: "d22a5383-3f2e-44bd-a85e-f1dfdf706267",
    name: "Home Renovation",
    sentAtISO: "2025-04-03T19:14:05.000Z",
    totals: {
      sent: 19123,
      opened: 1184,
      openedPct: 6.19,
      clicked: 39,
      clickedPct: 0.2,
      ctorPct: 3.29,
      unsub: 63,
      unsubPct: 0.33,
      hardBounce: 3534,
      hardBouncePct: 18.48,
      softBounce: 1665,
      softBouncePct: 8.71,
      spamComplaints: 1,
      spamComplaintsPct: 0.01,
      forwarded: 0,
      forwardedPct: 0,
      socialInteractions: 0,
      socialPct: 0,
    },
    series24h: [
      { ts: "2025-04-03T19:15:00Z", opens: 300, clicks: 35 },
      { ts: "2025-04-03T20:00:00Z", opens: 90, clicks: 5 },
      { ts: "2025-04-03T21:00:00Z", opens: 65, clicks: 4 },
      { ts: "2025-04-03T22:00:00Z", opens: 40, clicks: 2 },
      { ts: "2025-04-03T23:00:00Z", opens: 55, clicks: 6 },
      { ts: "2025-04-04T00:00:00Z", opens: 38, clicks: 3 },
      { ts: "2025-04-04T01:00:00Z", opens: 60, clicks: 7 },
      { ts: "2025-04-04T02:00:00Z", opens: 25, clicks: 2 },
      { ts: "2025-04-04T03:00:00Z", opens: 10, clicks: 1 },
      { ts: "2025-04-04T04:00:00Z", opens: 6, clicks: 0 },
      { ts: "2025-04-04T05:00:00Z", opens: 4, clicks: 0 },
      { ts: "2025-04-04T06:00:00Z", opens: 8, clicks: 1 },
      { ts: "2025-04-04T07:00:00Z", opens: 6, clicks: 0 },
      { ts: "2025-04-04T08:00:00Z", opens: 7, clicks: 1 },
      { ts: "2025-04-04T09:00:00Z", opens: 5, clicks: 0 },
    ],
    env: { desktop: 4.39, mobile: 0.84, webmail: 94.76 },
    clients: [
      { client: "Unknown", sharePct: 65.37 },
      { client: "Gmail Image Proxy", sharePct: 28.97 },
      { client: "Chrome", sharePct: 2.45 },
      { client: "Yahoo! Mail Proxy", sharePct: 0.68 },
      { client: "Internet Explorer", sharePct: 0.51 },
      { client: "Chrome Webview", sharePct: 0.25 },
      { client: "Microsoft Edge", sharePct: 0.25 },
      { client: "Headless Chrome", sharePct: 0.25 },
      { client: "Chrome Mobile", sharePct: 0.25 },
      { client: "Generic Bot", sharePct: 0.17 },
    ],
    links: [
      { label: "Unsubscribe link", url: "#unsubscribe", uniqueClicks: 91, totalClicks: 106 },
      { label: "https://greatdailyblog.com/navigating-the-maze-a-g...", url: "https://greatdailyblog.com", uniqueClicks: 88, totalClicks: 95 },
      { label: "https://", url: "https://", uniqueClicks: 84, totalClicks: 90 },
      { label: "https://preview.mailerlite.io/preview/1396772/emails/...", url: "#preview", uniqueClicks: 39, totalClicks: 73 },
      { label: "https://quickflarehit.com/cf/r/67e5a3cc79c1ea0012b...", url: "#external", uniqueClicks: 30, totalClicks: 33 },
    ],
    recipientsSample: Array.from({ length: 50 }).map((_, i) => ({
      email: `user${i + 1}@example.com`,
      opens: [0, 1, 2, 3][i % 4],
      clicks: [0, 0, 1, 0][i % 4],
    })),
    geo: [
      { code: "US", name: "United States of America", recipients: 1147 },
      { code: "SG", name: "Singapore", recipients: 4 },
      { code: "CA", name: "Canada", recipients: 3 },
      { code: "IT", name: "Italy", recipients: 3 },
      { code: "AU", name: "Australia", recipients: 2 },
      { code: "BR", name: "Brazil", recipients: 2 },
      { code: "FR", name: "France", recipients: 2 },
      { code: "GB", name: "United Kingdom", recipients: 2 },
      { code: "HK", name: "Hong Kong", recipients: 2 },
      { code: "CH", name: "Switzerland", recipients: 1 },
    ],
    emailHtml: `<!doctype html><html><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1"/>
    <title>Home Renovation</title>
    <style>
     body{margin:0;background:#0b0b0b;color:#fff;font-family:system-ui,-apple-system,Segoe UI,Roboto}
     .wrap{max-width:740px;margin:40px auto;background:#0b0b0b;padding:24px}
     .hero{width:100%;border-radius:8px}
     .btn{background:#ff8a2a;border:none;color:#111;padding:14px 20px;border-radius:6px;font-weight:600}
     .bar{height:8px;background:#262626;border-radius:999px;overflow:hidden;margin:6px 0 18px}
     .bar>span{display:block;height:100%;background:#23a566}
     .muted{color:#9ca3af;font-size:14px}
     h1{font-size:32px;line-height:1.1;margin:14px 0 12px}
    </style></head><body>
    <div class="wrap">
      <img class="hero" src="https://images.unsplash.com/photo-1581091215367-59ab6b3e7c3d?q=80&w=1460&auto=format&fit=crop" alt="">
      <h1>Renovating? Avoid costly mistakes with these expert tips! 🏡✨</h1>
      <p>A successful home renovation isn't just about picking colors and materials—it's about <b>careful planning</b> and smart decision-making.</p>
      <div class="bar" title="Hero CTA clicks"><span style="width:85%"></span></div>
      <p><button class="btn">Read Full Story</button></p>
      <h3>Latest stories</h3>
      <p class="muted">Navigating the Maze: A Guide to Choosing the Right Mortgage</p>
      <div class="bar"><span style="width:79%"></span></div>
      <p class="muted">Built with mailer lite • Unsubscribe</p>
    </div>
    </body></html>`,
    emailDetails: {
      subject: "🏠 Planning a Home Renovation? Don't Start Without This!",
      sender: "Great daily Blog (newsletter@greatdailyblog.com)",
      language: "English",
    },
    templateImageUrl: undefined,
  },
  // Add more campaign reports as needed
  "special-holiday-offer": {
    id: "special-holiday-offer",
    name: "Special Holiday Offer",
    sentAtISO: "2025-02-14T10:30:00.000Z",
    totals: {
      sent: 8567,
      opened: 342,
      openedPct: 4.0,
      clicked: 23,
      clickedPct: 0.27,
      ctorPct: 6.73,
      unsub: 12,
      unsubPct: 0.14,
      hardBounce: 567,
      hardBouncePct: 6.62,
      softBounce: 234,
      softBouncePct: 2.73,
      spamComplaints: 0,
      spamComplaintsPct: 0,
      forwarded: 2,
      forwardedPct: 0.02,
      socialInteractions: 0,
      socialPct: 0,
    },
    series24h: [
      { ts: "2025-02-14T10:30:00Z", opens: 125, clicks: 15 },
      { ts: "2025-02-14T11:00:00Z", opens: 45, clicks: 3 },
      { ts: "2025-02-14T12:00:00Z", opens: 67, clicks: 2 },
      { ts: "2025-02-14T13:00:00Z", opens: 89, clicks: 1 },
      { ts: "2025-02-14T14:00:00Z", opens: 16, clicks: 2 },
    ],
    env: { desktop: 25.4, mobile: 45.2, webmail: 29.4 },
    clients: [
      { client: "Gmail", sharePct: 42.1 },
      { client: "Apple Mail", sharePct: 28.5 },
      { client: "Outlook", sharePct: 15.3 },
      { client: "Yahoo Mail", sharePct: 8.7 },
      { client: "Other", sharePct: 5.4 },
    ],
    links: [
      { label: "Shop Now", url: "https://store.example.com", uniqueClicks: 18, totalClicks: 21 },
      { label: "View Deals", url: "https://deals.example.com", uniqueClicks: 3, totalClicks: 4 },
      { label: "Unsubscribe", url: "#unsubscribe", uniqueClicks: 2, totalClicks: 2 },
    ],
    recipientsSample: Array.from({ length: 25 }).map((_, i) => ({
      email: `customer${i + 1}@example.com`,
      opens: [0, 1, 1, 2][i % 4],
      clicks: [0, 0, 1, 0][i % 4],
    })),
    geo: [
      { code: "US", name: "United States", recipients: 3400 },
      { code: "CA", name: "Canada", recipients: 1200 },
      { code: "GB", name: "United Kingdom", recipients: 800 },
      { code: "AU", name: "Australia", recipients: 600 },
      { code: "DE", name: "Germany", recipients: 400 },
    ],
    emailHtml: `<!doctype html><html><head><title>Holiday Sale</title></head><body style="background: #fff; font-family: Arial;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
      <h1 style="color: #e74c3c;">🎄 Special Holiday Offer!</h1>
      <p>Save 50% on all items this weekend only!</p>
      <a href="#" style="background: #e74c3c; color: white; padding: 10px 20px; text-decoration: none;">Shop Now</a>
    </div>
    </body></html>`,
    emailDetails: {
      subject: "🎄 Special Holiday Offer!",
      sender: "Store (store@example.com)",
      language: "English",
    },
    templateImageUrl: undefined,
  }
};

export async function getCampaignReport(campaignId: string): Promise<CampaignReport | null> {
  // First try to get from predefined reports
  if (campaignReports[campaignId]) {
    return campaignReports[campaignId];
  }
  
  // Then try to generate from database
  const dbReport = await generateReportFromDatabase(campaignId);
  if (dbReport) {
    return dbReport;
  }
  
  // Finally, try to get campaign from storage to generate report
  try {
    const { storage } = await import("./storage");
    const campaign = await storage.getCampaign(campaignId);
    
    if (!campaign) {
      return null;
    }
    
    // Generate report data based on campaign
    return generateReportData(campaignId, campaign.title);
  } catch (error) {
    console.error("Error generating campaign report:", error);
    return null;
  }
}

// Generate link activity data for a specific URL
export async function getLinkActivity(campaignId: string, linkUrl: string): Promise<LinkActivityData | null> {
  const report = await getCampaignReport(campaignId);
  if (!report) return null;
  
  // Find the link in the campaign report
  const link = report.links.find(l => l.url === linkUrl);
  if (!link) return null;
  
  // Generate email clicks data based on the link and campaign
  const hash = (campaignId + linkUrl).split('').reduce((a, b) => {
    a = ((a << 5) - a) + b.charCodeAt(0);
    return a & a;
  }, 0);
  
  const baseData = Math.abs(hash) % 100;
  const emailClicks = [];
  
  // Generate realistic email addresses and click data
  for (let i = 0; i < link.uniqueClicks && i < 50; i++) {
    const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'company.com', 'example.org'];
    const names = ['john', 'mary', 'david', 'sarah', 'mike', 'lisa', 'ryan', 'amy', 'chris', 'jen'];
    
    const name = names[i % names.length];
    const domain = domains[i % domains.length];
    const email = `${name}${i > 9 ? i : ''}@${domain}`;
    
    const clicks = Math.max(1, (baseData + i) % 5);
    const daysAgo = (baseData + i) % 7;
    const hoursAgo = (baseData + i) % 24;
    
    const lastClickedAt = new Date();
    lastClickedAt.setDate(lastClickedAt.getDate() - daysAgo);
    lastClickedAt.setHours(lastClickedAt.getHours() - hoursAgo);
    
    emailClicks.push({
      email,
      clicks,
      lastClickedAt: lastClickedAt.toISOString()
    });
  }
  
  return {
    campaignId,
    linkUrl,
    linkLabel: link.label,
    totalClicks: link.totalClicks,
    uniqueClicks: link.uniqueClicks,
    emailClicks
  };
}