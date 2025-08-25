export type EmailClientShare = { client: string; sharePct: number };
export type EnvSplit = { desktop: number; mobile: number; webmail: number };

export type LinkRow = {
  label: string;
  url: string;
  uniqueClicks: number;
  totalClicks: number;
};

export type CountryRow = {
  code: string; // ISO2 for the map
  name: string;
  recipients: number;
};

export type SubscriberRow = {
  email: string;
  opens: number;
  clicks: number;
};

export type TimePoint = { ts: string; opens: number; clicks: number };

export type CampaignReport = {
  id: string;
  name: string;
  sentAtISO: string;
  totals: {
    sent: number;
    opened: number;
    openedPct: number;
    clicked: number;
    clickedPct: number;
    ctorPct: number; // click-to-open
    unsub: number;
    unsubPct: number;
    hardBounce: number;
    hardBouncePct: number;
    softBounce: number;
    softBouncePct: number;
    spamComplaints: number;
    spamComplaintsPct: number;
    forwarded: number;
    forwardedPct: number;
    socialInteractions: number;
    socialPct: number;
  };
  series24h: TimePoint[];
  env: EnvSplit;
  clients: EmailClientShare[];
  links: LinkRow[];
  recipientsSample: SubscriberRow[];
  geo: CountryRow[];
  emailHtml: string; // full HTML for "View email"
  emailDetails?: {
    subject: string;
    sender: string;
    language: string;
  };
  templateImageUrl?: string;
};