// Header configuration types for admin panel management
export interface HeaderConfig {
  company: {
    logo: string;
    logoColor: string;
    name: string;
    plan: string;
  };
  user: {
    name: string;
    email: string;
  };
  notifications: {
    hasNotifications: boolean;
    notificationCount: number;
  };
}

// API endpoint type for header configuration
export interface HeaderConfigResponse extends HeaderConfig {
  id: string;
  updatedAt: Date;
}