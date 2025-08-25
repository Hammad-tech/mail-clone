import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dashboard from "@/pages/dashboard";
import Campaigns from "@/pages/campaigns";
import CampaignReport from "@/pages/campaign-report";
import LinkActivity from "@/pages/link-activity";
import ViewEmail from "@/pages/view-email";
import Subscribers from "@/pages/subscribers";
import Forms from "@/pages/forms";
import Sites from "@/pages/sites";
import Automation from "@/pages/automation";
import { Automations } from "@/pages/automations";
import { Products } from "@/pages/products";
import AccountSettings from "@/pages/account-settings";
import Admin from "@/pages/admin";
import AdminCampaignReports from "@/pages/admin-campaign-reports";
import AdminForms from "@/pages/admin-forms";
import AdminSites from "@/pages/admin-sites";
import AdminAutomation from "@/pages/admin-automation";
import Integrations from "@/pages/integrations";
import FileManager from "@/pages/file-manager";
import MyTemplates from "@/pages/my-templates";
import Upgrade from "@/pages/upgrade";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/campaigns" component={Campaigns} />
      <Route path="/campaign-report/:id" component={CampaignReport} />
      <Route path="/campaign-report/:campaignId/link-activity" component={LinkActivity} />
      <Route path="/campaign-report/:campaignId/view-email" component={ViewEmail} />
      <Route path="/campaign-report/:campaignId/subscriber-activity" component={Subscribers} />
      <Route path="/campaign-report/:campaignId/location-data" component={Dashboard} />

      <Route path="/subscribers" component={Subscribers} />
      <Route path="/forms" component={Forms} />
      <Route path="/sites" component={Sites} />
      <Route path="/automation" component={Automation} />
      <Route path="/automations" component={Automations} />
      <Route path="/products" component={Products} />
      <Route path="/account-settings" component={AccountSettings} />
      <Route path="/admin" component={Admin} />
      <Route path="/admin/campaign-reports" component={AdminCampaignReports} />
      <Route path="/admin/forms" component={AdminForms} />
      <Route path="/admin/sites" component={AdminSites} />
      <Route path="/admin/automation" component={AdminAutomation} />
      <Route path="/admin/subscribers" component={Subscribers} />
      <Route path="/integrations" component={Integrations} />
      <Route path="/file-manager" component={FileManager} />
      <Route path="/my-templates" component={MyTemplates} />
      <Route path="/upgrade" component={Upgrade} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
