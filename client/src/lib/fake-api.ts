import { CampaignReport } from "@shared/campaign-report-types";

const KEY = "mlite-demo-report";

const seedHtml = `
<!doctype html><html><head><meta charset="utf-8">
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
</body></html>
`;

const seed: CampaignReport = {
  id: "home-renovation",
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
    socialPct: 0,
    forwardedPct: 0,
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
  emailHtml: seedHtml,
};

export function getReport(): CampaignReport {
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    localStorage.setItem(KEY, JSON.stringify(seed));
    return seed;
  }
  return JSON.parse(raw) as CampaignReport;
}

export function saveReport(next: CampaignReport) {
  localStorage.setItem(KEY, JSON.stringify(next));
}

export function updateTotals(patch: Partial<CampaignReport["totals"]>) {
  const r = getReport();
  r.totals = { ...r.totals, ...patch };
  saveReport(r);
  return r;
}