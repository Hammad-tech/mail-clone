import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Mail, MousePointer, UserX } from "lucide-react";

export default function SubscriberActivityPage() {
  const { campaignId } = useParams();

  // Mock subscriber activity data
  const subscriberActivity = [
    {
      email: "user1@example.com",
      opens: 1,
      clicks: 1,
      lastActivity: "2025-04-07 15:23",
      status: "active"
    },
    {
      email: "user2@example.com", 
      opens: 2,
      clicks: 0,
      lastActivity: "2025-04-07 14:15",
      status: "active"
    },
    {
      email: "user3@example.com",
      opens: 1,
      clicks: 1,
      lastActivity: "2025-04-07 13:45", 
      status: "active"
    },
    {
      email: "user4@example.com",
      opens: 0,
      clicks: 0,
      lastActivity: "Never",
      status: "inactive"
    },
    {
      email: "user5@example.com",
      opens: 3,
      clicks: 2,
      lastActivity: "2025-04-07 11:22",
      status: "active"
    },
    {
      email: "user6@example.com",
      opens: 1,
      clicks: 0,
      lastActivity: "2025-04-07 10:15",
      status: "active"
    },
    {
      email: "user7@example.com",
      opens: 0,
      clicks: 0,
      lastActivity: "Never",
      status: "unsubscribed"
    },
    {
      email: "user8@example.com",
      opens: 2,
      clicks: 1,
      lastActivity: "2025-04-07 09:45",
      status: "active"
    },
    {
      email: "user9@example.com",
      opens: 1,
      clicks: 0,
      lastActivity: "2025-04-07 08:30",
      status: "active"
    },
    {
      email: "user10@example.com",
      opens: 4,
      clicks: 3,
      lastActivity: "2025-04-07 16:10",
      status: "active"
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case "inactive":
        return <Badge variant="secondary">Inactive</Badge>;
      case "unsubscribed":
        return <Badge className="bg-red-100 text-red-800">Unsubscribed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen max-h-screen flex bg-gray-100">
      <div className="hidden lg:block fixed left-0 top-0 h-full">
        <Sidebar />
      </div>
      
      <div className="flex-1 lg:ml-64 overflow-auto min-w-0">
        <Header />
        
        <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
          <div className="mb-6">
            <Button 
              variant="ghost" 
              className="mb-4 text-gray-600 hover:text-gray-900"
              onClick={() => window.history.back()}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Campaign Report
            </Button>
            <h1 className="text-2xl font-medium text-gray-900 mb-2">Subscriber Activity</h1>
            <p className="text-gray-600">Individual subscriber engagement for this campaign</p>
          </div>

          {/* Activity Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-semibold">8</div>
                  <div className="text-sm text-gray-600">Total Opens</div>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <MousePointer className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-semibold">5</div>
                  <div className="text-sm text-gray-600">Total Clicks</div>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <UserX className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <div className="text-2xl font-semibold">1</div>
                  <div className="text-sm text-gray-600">Unsubscribed</div>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <span className="text-gray-600 font-semibold">%</span>
                </div>
                <div>
                  <div className="text-2xl font-semibold">70%</div>
                  <div className="text-sm text-gray-600">Engagement Rate</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Subscriber Activity Table */}
          <Card className="overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold">Individual Subscriber Activity</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Opens
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Clicks
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last Activity
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {subscriberActivity.map((subscriber, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {subscriber.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900">
                        {subscriber.opens}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900">
                        {subscriber.clicks}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {subscriber.lastActivity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {getStatusBadge(subscriber.status)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            <div className="px-6 py-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  Showing 1 to 10 of 15 results
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" disabled>
                    Previous
                  </Button>
                  <Button variant="outline" size="sm">
                    Next
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}