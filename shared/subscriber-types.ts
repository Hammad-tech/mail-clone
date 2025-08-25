export type SubscriberStatus = 'active' | 'unsubscribed' | 'bounced' | 'pending';

export interface Subscriber {
  id: string;
  email: string;
  name: string | null;
  status: SubscriberStatus;
  sent: number;
  opens: number;
  clicks: number;
  subscribedAt: string;
  lastActivity?: string;
  location?: string;
  groups?: string[];
  customFields?: Record<string, any>;
}

export interface SubscriberGroup {
  id: string;
  name: string;
  description?: string;
  subscribers: number;
  openRate: number;
  clickRate: number;
  createdAt: string;
  updatedAt?: string;
  isDefault?: boolean;
}

export type FieldType = 'text' | 'number' | 'date' | 'select' | 'checkbox' | 'radio';

export interface CustomField {
  id: string;
  name: string;
  type: FieldType;
  tag: string;
  required: boolean;
  description?: string;
  options?: string[];
  defaultValue?: any;
  createdAt: string;
  updatedAt?: string;
}

export interface SubscriberStats {
  total: number;
  active: number;
  unsubscribed: number;
  bounced: number;
  pending: number;
  avgOpenRate: number;
  avgClickRate: number;
  growthRate: number;
  lastUpdated: string;
}

export interface SubscriberFilter {
  status?: SubscriberStatus | 'all';
  group?: string;
  search?: string;
  dateRange?: {
    from?: string;
    to?: string;
  };
  sortBy?: 'email' | 'name' | 'subscribedAt' | 'lastActivity';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface SubscriberMetrics {
  total: number;
  active: number;
  unsubscribed: number;
  bounced: number;
  pending: number;
  avgOpenRate: number;
  avgClickRate: number;
  growthRate: number;
  lastUpdated: string;
  topLocations: Array<{ name: string; count: number; percentage: number }>;
  topEmailClients: Array<{ name: string; count: number; percentage: number }>;
  subscriptionGrowth: Array<{ date: string; count: number }>;
}
