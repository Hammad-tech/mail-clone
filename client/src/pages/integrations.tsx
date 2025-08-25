import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Settings, Link, Zap, ShoppingBag, Palette, FileText, Globe, Target } from "lucide-react";

const IntegrationCard = ({ 
  title, 
  description, 
  icon: Icon, 
  category = "featured" 
}: { 
  title: string; 
  description: string; 
  icon: any;
  category?: "api" | "featured" | "other";
}) => (
  <div className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-green-100 rounded-lg">
          <Icon className="w-5 h-5 text-green-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
          <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
        </div>
      </div>
      <Button variant="outline" size="sm" className="ml-4">
        Use
      </Button>
    </div>
  </div>
);

export default function IntegrationsPage() {
  const [activeTab, setActiveTab] = useState("all");
  
  const apiIntegrations = [
    {
      title: "MailerLite API",
      description: "Our API makes it easy for developers to simply and smoothly integrate with other apps.",
      icon: Settings
    },
    {
      title: "E-commerce API",
      description: "Our e-commerce API makes it easy for developers to simply and smoothly integrate with other shops.",
      icon: ShoppingBag
    },
    {
      title: "Webhooks",
      description: "Manage webhook integration to increase automation, don't miss anything.",
      icon: Zap
    }
  ];

  const featuredIntegrations = [
    {
      title: "WooCommerce",
      description: "Connect your WooCommerce store with MailerLite and add your customers to your subscriber list.",
      icon: ShoppingBag
    },
    {
      title: "BigCommerce",
      description: "Connect your BigCommerce store with MailerLite and add your customers to your subscriber list.",
      icon: ShoppingBag
    },
    {
      title: "Squarespace",
      description: "Connect your Squarespace website with MailerLite and sync your subscribers.",
      icon: Globe
    },
    {
      title: "Figma",
      description: "Create beautiful graphics in Figma and send them straight to your MailerLite File manager.",
      icon: Palette
    },
    {
      title: "Adobe Express",
      description: "Sync designs between MailerLite and Adobe Express in just a few clicks.",
      icon: Palette
    },
    {
      title: "Wix",
      description: "Seamlessly connect Wix with MailerLite for automated emails, cart recovery, and data-driven marketing.",
      icon: Globe
    },
    {
      title: "Zapier",
      description: "Integrate with all the tools, applications, and services you need to manage your business.",
      icon: Zap
    },
    {
      title: "Canva",
      description: "Create, import, impress: Email design simplified.",
      icon: Palette
    },
    {
      title: "Shopify",
      description: "Connect your Shopify store with MailerLite and add your customers to your subscriber list.",
      icon: ShoppingBag
    },
    {
      title: "Facebook Audiences",
      description: "Sync your segments with Facebook Audience and include subscribers in campaign targeting.",
      icon: Target
    },
    {
      title: "WordPress",
      description: "Use our WordPress integration to collect subscribers from your WordPress blog.",
      icon: FileText
    },
    {
      title: "MailerCheck",
      description: "With MailerCheck you take control of your email list.",
      icon: Target
    },
    {
      title: "Stripe",
      description: "Connect your Stripe account to start selling digital products and subscriptions directly from your MailerLite landing pages and websites.",
      icon: ShoppingBag
    }
  ];

  const otherOptions = [
    {
      title: "Connect to 140+ tools",
      description: "Can't see the integration you're looking for? Click the button to browse our entire library.",
      icon: Link
    },
    {
      title: "Request integration",
      description: "If you can't find the integration you need, let us know! Fill out the form to make a request.",
      icon: Target
    }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "api":
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">MailerLite API</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {apiIntegrations.map((integration, index) => (
                <IntegrationCard key={index} {...integration} category="api" />
              ))}
            </div>
          </div>
        );
      case "featured":
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Featured integrations</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {featuredIntegrations.map((integration, index) => (
                <IntegrationCard key={index} {...integration} category="featured" />
              ))}
            </div>
          </div>
        );
      case "other":
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Other options</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {otherOptions.map((integration, index) => (
                <IntegrationCard key={index} {...integration} category="other" />
              ))}
            </div>
          </div>
        );
      default:
        return (
          <div className="space-y-8">
            {/* API Section */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">MailerLite API</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {apiIntegrations.map((integration, index) => (
                  <IntegrationCard key={index} {...integration} category="api" />
                ))}
              </div>
            </div>

            {/* Featured Integrations */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Featured integrations</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {featuredIntegrations.map((integration, index) => (
                  <IntegrationCard key={index} {...integration} category="featured" />
                ))}
              </div>
            </div>

            {/* Other Options */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Other options</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {otherOptions.map((integration, index) => (
                  <IntegrationCard key={index} {...integration} category="other" />
                ))}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 lg:block hidden">
          <Sidebar />
        </div>

        {/* Main content */}
        <div className="flex-1 lg:ml-64 overflow-auto min-w-0">
          {/* Header */}
          <Header />

          {/* Page content */}
          <div className="pl-8 pr-6 py-6">
            <div className="text-sm text-gray-500 mb-2">
              Integrations
            </div>
            <h1 className="text-3xl font-semibold mb-6">Integrations</h1>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="flex space-x-8">
                <button
                  onClick={() => setActiveTab("all")}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "all"
                      ? "border-green-500 text-green-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setActiveTab("api")}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "api"
                      ? "border-green-500 text-green-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  API
                </button>
                <button
                  onClick={() => setActiveTab("featured")}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "featured"
                      ? "border-green-500 text-green-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Featured
                </button>
                <button
                  onClick={() => setActiveTab("other")}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "other"
                      ? "border-green-500 text-green-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Other
                </button>
              </nav>
            </div>

            {/* Content */}
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}
