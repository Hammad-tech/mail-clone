import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Save, RefreshCw, Eye } from "lucide-react";
import type { Campaign } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

interface CampaignReportForm {
  id: string;
  campaignId: string;
  totalEmailsSent: number;
  opened: number;
  clicked: number;
  unsubscribed: number;
  hardBounce: number;
  softBounce: number;
  spamComplaints: number;
  forwarded: number;
  socialInteractions: number;
  desktopPercentage: number;
  mobilePercentage: number;
  webmailPercentage: number;
  emailSubject: string;
  emailSender: string;
  emailLanguage: string;
  // Top Email Clients
  gmailPercentage: number;
  outlookPercentage: number;
  yahooPercentage: number;
  appleMailPercentage: number;
  otherClientsPercentage: number;
  // Subscriber Activity
  activeSubscribers: number;
  inactiveSubscribers: number;
  newSubscribers: number;
  // Location Data
  usPercentage: number;
  ukPercentage: number;
  canadaPercentage: number;
  germanyPercentage: number;
  francePercentage: number;
  otherCountriesPercentage: number;
  // Template Image
  templateImageUrl?: string;
}

export default function AdminCampaignReportsPage() {
  const [selectedCampaign, setSelectedCampaign] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [newSubscriberEmail, setNewSubscriberEmail] = useState("");
  const [newSubscriberName, setNewSubscriberName] = useState("");
  const [newSubscriberOpens, setNewSubscriberOpens] = useState(0);
  const [newSubscriberClicks, setNewSubscriberClicks] = useState(0);
  const [subscriberActivities, setSubscriberActivities] = useState<Array<{
    email: string;
    opens: number;
    clicks: number;
  }>>([]);
  const [currentSubscriberPage, setCurrentSubscriberPage] = useState(1);
  const [subscribersPerPage] = useState(10);
  const [newLinkLabel, setNewLinkLabel] = useState("");
  const [newLinkUrl, setNewLinkUrl] = useState("");
  const [newLinkUniqueClicks, setNewLinkUniqueClicks] = useState(0);
  const [newLinkTotalClicks, setNewLinkTotalClicks] = useState(0);
  const [linkActivities, setLinkActivities] = useState<Array<{
    label: string;
    url: string;
    uniqueClicks: number;
    totalClicks: number;
  }>>([]);
  const [reportForm, setReportForm] = useState<CampaignReportForm>({
    id: "",
    campaignId: "",
    totalEmailsSent: 0,
    opened: 0,
    clicked: 0,
    unsubscribed: 0,
    hardBounce: 0,
    softBounce: 0,
    spamComplaints: 0,
    forwarded: 0,
    socialInteractions: 0,
    desktopPercentage: 33,
    mobilePercentage: 34,
    webmailPercentage: 33,
    emailSubject: "",
    emailSender: "",
    emailLanguage: "English",
    // Top Email Clients - default to realistic values
    gmailPercentage: 28,
    outlookPercentage: 15,
    yahooPercentage: 12,
    appleMailPercentage: 22,
    otherClientsPercentage: 23,
    // Subscriber Activity
    activeSubscribers: 0,
    inactiveSubscribers: 0,
    newSubscribers: 0,
    // Location Data - default to realistic values
    usPercentage: 45,
    ukPercentage: 15,
    canadaPercentage: 10,
    germanyPercentage: 8,
    francePercentage: 7,
    otherCountriesPercentage: 15
  });

  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Toast notification helper
  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    toast({ 
      title: message,
      variant: type === 'error' ? 'destructive' : 'default'
    });
  };

  // Fetch campaigns
  const { data: campaigns = [] } = useQuery<Campaign[]>({
    queryKey: ["/api/campaigns"],
  });

  // Fetch campaign report data
  const { data: campaignReports = [] } = useQuery<Array<CampaignReportForm>>({
    queryKey: ["/api/campaign-reports"],
  });

  // Fetch subscriber activity data for selected campaign
  const { data: backendSubscriberData = [], isLoading: subscriberLoading, error: subscriberError } = useQuery<Array<{
    email: string;
    opens: number;
    clicks: number;
  }>>({
    queryKey: ["/api/campaigns", selectedCampaign, "subscriber-activity"],
    enabled: !!selectedCampaign,
    refetchOnWindowFocus: false,
    staleTime: 0, // Always fetch fresh data
  });

  // Fetch link activity data for selected campaign
  const { data: backendLinkData = [], isLoading: linkLoading, error: linkError } = useQuery<Array<{
    label: string;
    url: string;
    uniqueClicks: number;
    totalClicks: number;
  }>>({
    queryKey: ["/api/campaigns", selectedCampaign, "link-activity"],
    enabled: !!selectedCampaign,
    refetchOnWindowFocus: false,
    staleTime: 0, // Always fetch fresh data
  });

  // Update campaign report mutation
  const updateReportMutation = useMutation({
    mutationFn: async (data: CampaignReportForm) => {
      if (data.id) {
        // Update existing report
        const response = await fetch(`/api/campaign-reports/${data.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error("Failed to update report");
        return response.json();
      } else {
        // Create new report
        const response = await fetch(`/api/campaigns/${data.campaignId}/reports`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error("Failed to create report");
        return response.json();
      }
    },
         onSuccess: (data) => {
       console.log('Report updated successfully:', data);
       queryClient.invalidateQueries({ queryKey: ["/api/campaign-reports"] });
       // Also invalidate the specific campaign queries to refresh data
       if (selectedCampaign) {
         queryClient.invalidateQueries({ queryKey: ["/api/campaigns", selectedCampaign, "subscriber-activity"] });
         queryClient.invalidateQueries({ queryKey: ["/api/campaigns", selectedCampaign, "link-activity"] });
       }
       // Update the form with the new ID if it was created
       if (!reportForm.id && data.id) {
         setReportForm(prev => ({ ...prev, id: data.id }));
       }
       showToast('Campaign report updated successfully!');
     },
    onError: (error) => {
      console.error('Failed to update report:', error);
      showToast('Failed to update campaign report. Please try again.', 'error');
    },
  });

  // Handle input changes with better state management
  const handleInputChange = (field: keyof CampaignReportForm, value: string | number) => {
    console.log(`Updating ${field} to:`, value);
    setReportForm(prev => {
      const newForm = { ...prev, [field]: value };
      console.log('New form state:', newForm);
      return newForm;
    });
  };

  // Handle campaign selection
  useEffect(() => {
    if (selectedCampaign) {
      const campaign = campaigns.find(c => c.id === selectedCampaign);
      if (campaign) {
        // Try to find existing report data
        const existingReport = campaignReports.find(r => r.campaignId === selectedCampaign);
        
        console.log('Campaign selected:', campaign);
        console.log('Existing report:', existingReport);
        
        // Only update form if we don't already have data for this campaign
        if (reportForm.campaignId !== selectedCampaign) {
          const newFormData = {
            id: existingReport?.id || "",
            campaignId: selectedCampaign,
            emailSubject: campaign.subject || "",
            emailSender: "noreply@mailclone.com",
            totalEmailsSent: existingReport?.totalEmailsSent || campaign.recipientCount || 0,
            opened: existingReport?.opened || campaign.openedCount || 0,
            clicked: existingReport?.clicked || campaign.clickedCount || 0,
            unsubscribed: existingReport?.unsubscribed || campaign.unsubscribedCount || 0,
            hardBounce: existingReport?.hardBounce || 0,
            softBounce: existingReport?.softBounce || 0,
            spamComplaints: existingReport?.spamComplaints || 0,
            forwarded: existingReport?.forwarded || 0,
            socialInteractions: existingReport?.socialInteractions || 0,
            desktopPercentage: existingReport?.desktopPercentage || 33,
            mobilePercentage: existingReport?.mobilePercentage || 34,
            webmailPercentage: existingReport?.webmailPercentage || 33,
            emailLanguage: existingReport?.emailLanguage || "English",
            // Top Email Clients - default to realistic values
            gmailPercentage: (existingReport as any)?.gmailPercentage || 28,
            outlookPercentage: (existingReport as any)?.outlookPercentage || 15,
            yahooPercentage: (existingReport as any)?.yahooPercentage || 12,
            appleMailPercentage: (existingReport as any)?.appleMailPercentage || 22,
            otherClientsPercentage: (existingReport as any)?.otherClientsPercentage || 23,
            // Subscriber Activity
            activeSubscribers: (existingReport as any)?.activeSubscribers || 0,
            inactiveSubscribers: (existingReport as any)?.inactiveSubscribers || 0,
            newSubscribers: (existingReport as any)?.newSubscribers || 0,
            // Location Data - default to realistic values
            usPercentage: (existingReport as any)?.usPercentage || 45,
            ukPercentage: (existingReport as any)?.ukPercentage || 15,
            canadaPercentage: (existingReport as any)?.canadaPercentage || 10,
            germanyPercentage: (existingReport as any)?.germanyPercentage || 8,
            francePercentage: (existingReport as any)?.francePercentage || 7,
            otherCountriesPercentage: (existingReport as any)?.otherCountriesPercentage || 15,
            // Template image
            templateImageUrl: (existingReport as any)?.templateImageUrl || undefined
          };
          
          console.log('Setting new form data:', newFormData);
          setReportForm(newFormData);
        }
      }
    }
  }, [selectedCampaign, campaigns, campaignReports, reportForm.campaignId]);

  // Sync subscriber and link data when backend data changes
  useEffect(() => {
    console.log('Backend subscriber data changed:', backendSubscriberData);
    if (backendSubscriberData && backendSubscriberData.length > 0) {
      const formattedData = backendSubscriberData.map((item: any) => ({
        email: item.email,
        opens: item.opens,
        clicks: item.clicks
      }));
      console.log('Setting subscriber activities:', formattedData);
      setSubscriberActivities(formattedData);
      setCurrentSubscriberPage(1);
    } else if (selectedCampaign) {
      // If no backend data, start with empty state
      console.log('No backend subscriber data, clearing local state');
      setSubscriberActivities([]);
    }
  }, [backendSubscriberData, selectedCampaign]);

  useEffect(() => {
    console.log('Backend link data changed:', backendLinkData);
    if (backendLinkData && backendLinkData.length > 0) {
      const formattedData = backendLinkData.map((item: any) => ({
        label: item.label,
        url: item.url,
        uniqueClicks: item.uniqueClicks,
        totalClicks: item.totalClicks
      }));
      console.log('Setting link activities:', formattedData);
      setLinkActivities(formattedData);
    } else if (selectedCampaign) {
      // If no backend data, start with empty state
      console.log('No backend link data, clearing local state');
      setLinkActivities([]);
    }
  }, [backendLinkData, selectedCampaign]);

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate environment percentages
    if (reportForm.desktopPercentage + reportForm.mobilePercentage + reportForm.webmailPercentage !== 100) {
      showToast("Environment percentages must equal 100%", 'error');
      return;
    }
    
    // Validate email client percentages
    if (reportForm.gmailPercentage + reportForm.outlookPercentage + reportForm.yahooPercentage + 
        reportForm.appleMailPercentage + reportForm.otherClientsPercentage !== 100) {
      showToast("Email client percentages must equal 100%", 'error');
      return;
    }
    
    // Validate location percentages
    if (reportForm.usPercentage + reportForm.ukPercentage + reportForm.canadaPercentage + 
        reportForm.germanyPercentage + reportForm.francePercentage + reportForm.otherCountriesPercentage !== 100) {
      showToast("Location percentages must equal 100%", 'error');
      return;
    }
    
    // Submit the form
    updateReportMutation.mutate(reportForm);
  };

  // Calculate percentages
  const calculatePercentages = () => {
    const total = reportForm.totalEmailsSent;
    if (total === 0) return {};
    
    return {
      openedPct: ((reportForm.opened / total) * 100).toFixed(2),
      clickedPct: ((reportForm.clicked / total) * 100).toFixed(2),
      unsubPct: ((reportForm.unsubscribed / total) * 100).toFixed(2),
      hardBouncePct: ((reportForm.hardBounce / total) * 100).toFixed(2),
      softBouncePct: ((reportForm.softBounce / total) * 100).toFixed(2),
      spamPct: ((reportForm.spamComplaints / total) * 100).toFixed(2),
      forwardedPct: ((reportForm.forwarded / total) * 100).toFixed(2),
      socialPct: ((reportForm.socialInteractions / total) * 100).toFixed(2),
    };
  };

  const percentages = calculatePercentages();

  // File handling functions
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setSelectedFile(file || null);
  };

  const handleUploadTemplate = async () => {
    if (!selectedFile || !selectedCampaign) return;
    
    try {
      // For now, we'll create a mock URL - in production this would upload to a server
      const mockUrl = URL.createObjectURL(selectedFile);
      
      // Update the form with the new template URL
      setReportForm(prev => ({ ...prev, templateImageUrl: mockUrl }));
      
      // Update the campaign report in the database
      const response = await fetch(`/api/campaigns/${selectedCampaign}/template-image`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ templateImageUrl: mockUrl }),
      });
      
      if (response.ok) {
        showToast('Template image uploaded successfully!');
        setSelectedFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        
        // Invalidate queries to refresh the data
        queryClient.invalidateQueries({ queryKey: ["/api/campaign-reports"] });
        queryClient.invalidateQueries({ queryKey: ["/api/campaigns", selectedCampaign, "report"] });
      } else {
        throw new Error('Failed to upload template');
      }
    } catch (error) {
      console.error('Error uploading template:', error);
      showToast('Failed to upload template image. Please try again.', 'error');
    }
  };

  // Subscriber activity management
  const addSubscriber = async () => {
    if (!newSubscriberEmail.trim()) {
      showToast('Please enter an email address', 'error');
      return;
    }
    
    if (!selectedCampaign) {
      showToast('Please select a campaign first', 'error');
      return;
    }
    
    const newSubscriber = {
      email: newSubscriberEmail.trim(),
      name: newSubscriberName.trim() || null,
      opens: newSubscriberOpens || 0,
      clicks: newSubscriberClicks || 0,
      status: 'active'
    };
    
    // Reset the form fields after creating the subscriber
    setNewSubscriberOpens(0);
    setNewSubscriberClicks(0);
    
    // Update local state optimistically
    const updatedSubscribers = [...subscriberActivities, newSubscriber];
    setSubscriberActivities(updatedSubscribers);
    
    try {
      const response = await fetch(`/api/campaigns/${selectedCampaign}/subscriber-activity`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscribers: updatedSubscribers }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to save subscriber');
      }
      
      // Clear form on success
      setNewSubscriberEmail('');
      setNewSubscriberName('');
      
      showToast('Subscriber added successfully!');
      
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ 
        queryKey: ["/api/campaigns", selectedCampaign, "subscriber-activity"],
        refetchType: 'active'
      });
    } catch (error) {
      console.error('Error saving subscriber:', error);
      showToast(error instanceof Error ? error.message : 'Failed to save subscriber', 'error');
      // Re-fetch the latest data on error
      queryClient.invalidateQueries({ 
        queryKey: ["/api/campaigns", selectedCampaign, "subscriber-activity"],
        refetchType: 'active'
      });
    }
  };

  const updateSubscriber = async (index: number, field: 'opens' | 'clicks', value: number) => {
    if (!selectedCampaign) {
      showToast('Please select a campaign first', 'error');
      return;
    }

    // Update local state
    const updatedSubscribers = subscriberActivities.map((sub, i) => 
      i === index ? { ...sub, [field]: value } : sub
    );
    setSubscriberActivities(updatedSubscribers);

    // Save to database immediately
    try {
      const response = await fetch(`/api/campaigns/${selectedCampaign}/subscriber-activity`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscribers: updatedSubscribers }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to save subscriber update');
      }
      
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ 
        queryKey: ["/api/campaigns", selectedCampaign, "subscriber-activity"],
        refetchType: 'active'
      });
    } catch (error) {
      console.error('Error updating subscriber:', error);
      showToast(error instanceof Error ? error.message : 'Failed to save subscriber update', 'error');
      // Re-fetch the latest data on error
      queryClient.invalidateQueries({ 
        queryKey: ["/api/campaigns", selectedCampaign, "subscriber-activity"],
        refetchType: 'active'
      });
    }
  };

  const removeSubscriber = async (index: number) => {
    if (!selectedCampaign) {
      showToast('Please select a campaign first', 'error');
      return;
    }
    
    // Preserve the subscriber in case of error
    const subscriberToRemove = subscriberActivities[index];
    
    // Update local state optimistically
    const updatedSubscribers = subscriberActivities.filter((_, i) => i !== index);
    setSubscriberActivities(updatedSubscribers);
    
    try {
      const response = await fetch(`/api/campaigns/${selectedCampaign}/subscriber-activity`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscribers: updatedSubscribers }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to remove subscriber');
      }
      
      showToast('Subscriber removed successfully!');
      
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ 
        queryKey: ["/api/campaigns", selectedCampaign, "subscriber-activity"],
        refetchType: 'active'
      });
    } catch (error) {
      console.error('Error removing subscriber:', error);
      showToast(error instanceof Error ? error.message : 'Failed to remove subscriber', 'error');
      // Re-add the subscriber on error
      setSubscriberActivities([
        ...subscriberActivities.slice(0, index),
        subscriberToRemove,
        ...subscriberActivities.slice(index + 1)
      ]);
    }
  };

  // Pagination functions
  const getCurrentSubscribers = () => {
    const startIndex = (currentSubscriberPage - 1) * subscribersPerPage;
    const endIndex = startIndex + subscribersPerPage;
    return subscriberActivities.slice(startIndex, endIndex);
  };

  const totalSubscriberPages = Math.ceil(subscriberActivities.length / subscribersPerPage);

  const goToSubscriberPage = (page: number) => {
    setCurrentSubscriberPage(page);
  };





  // Link activity management
  const addLink = async () => {
    if (!newLinkLabel.trim() || !newLinkUrl.trim()) {
      showToast('Please enter both label and URL', 'error');
      return;
    }
    
    if (!selectedCampaign) {
      showToast('Please select a campaign first', 'error');
      return;
    }
    
    const newLink = {
      label: newLinkLabel,
      url: newLinkUrl,
      uniqueClicks: newLinkUniqueClicks,
      totalClicks: newLinkTotalClicks
    };
    
    // Update local state
    const updatedLinks = [...linkActivities, newLink];
    setLinkActivities(updatedLinks);
    
    // Save to database immediately
    try {
      const response = await fetch(`/api/campaigns/${selectedCampaign}/link-activity`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ links: updatedLinks }),
      });

      if (response.ok) {
        // Clear form
        setNewLinkLabel("");
        setNewLinkUrl("");
        setNewLinkUniqueClicks(0);
        setNewLinkTotalClicks(0);
        
        showToast('Link added and saved successfully!');
        
        // Invalidate queries to refresh data
        queryClient.invalidateQueries({ queryKey: ["/api/campaigns", selectedCampaign, "link-activity"] });
        queryClient.invalidateQueries({ queryKey: ["/api/campaigns", selectedCampaign, "report"] });
      } else {
        throw new Error('Failed to save link');
      }
    } catch (error) {
      console.error('Error saving link:', error);
      showToast('Failed to save link. Please try again.', 'error');
      // Revert local state on error
      setLinkActivities(prev => prev.slice(0, -1));
    }
  };

  const updateLink = async (index: number, field: 'uniqueClicks' | 'totalClicks', value: number) => {
    if (!selectedCampaign) {
      showToast('Please select a campaign first', 'error');
      return;
    }

    // Update local state
    const updatedLinks = linkActivities.map((link, i) => 
      i === index ? { ...link, [field]: value } : link
    );
    setLinkActivities(updatedLinks);

    // Save to database immediately
    try {
      const response = await fetch(`/api/campaigns/${selectedCampaign}/link-activity`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ links: updatedLinks }),
      });

      if (response.ok) {
        // Invalidate queries to refresh data
        queryClient.invalidateQueries({ queryKey: ["/api/campaigns", selectedCampaign, "link-activity"] });
        queryClient.invalidateQueries({ queryKey: ["/api/campaigns", selectedCampaign, "report"] });
      } else {
        throw new Error('Failed to save link update');
      }
    } catch (error) {
      console.error('Error updating link:', error);
      showToast('Failed to save link update', 'error');
      // Revert local state on error
      setLinkActivities(linkActivities);
    }
  };

  const removeLink = async (index: number) => {
    if (!selectedCampaign) {
      showToast('Please select a campaign first', 'error');
      return;
    }

    // Update local state
    const updatedLinks = linkActivities.filter((_, i) => i !== index);
    setLinkActivities(updatedLinks);

    // Save to database immediately
    try {
      const response = await fetch(`/api/campaigns/${selectedCampaign}/link-activity`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ links: updatedLinks }),
      });

      if (response.ok) {
        showToast('Link removed successfully!');
        
        // Invalidate queries to refresh data
        queryClient.invalidateQueries({ queryKey: ["/api/campaigns", selectedCampaign, "link-activity"] });
        queryClient.invalidateQueries({ queryKey: ["/api/campaigns", selectedCampaign, "report"] });
      } else {
        throw new Error('Failed to remove link');
      }
    } catch (error) {
      console.error('Error removing link:', error);
      showToast('Failed to remove link', 'error');
      // Revert local state on error
      setLinkActivities(linkActivities);
    }
  };

  // Save subscriber and link activity data
  const saveActivityData = async () => {
    if (!selectedCampaign) {
      showToast('Please select a campaign first', 'error');
      return;
    }

    try {
      console.log('Saving subscriber data:', subscriberActivities);
      console.log('Saving link data:', linkActivities);

      // Save subscriber activity
      const subscriberResponse = await fetch(`/api/campaigns/${selectedCampaign}/subscriber-activity`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscribers: subscriberActivities }),
      });

      // Save link activity
      const linkResponse = await fetch(`/api/campaigns/${selectedCampaign}/link-activity`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ links: linkActivities }),
      });

      if (subscriberResponse.ok && linkResponse.ok) {
        const subscriberResult = await subscriberResponse.json();
        const linkResult = await linkResponse.json();
        
        console.log('Save results:', { subscriberResult, linkResult });
        
        showToast(`Activity data saved successfully! Subscribers: ${subscriberResult.count}, Links: ${linkResult.count}`);
        
        // Invalidate queries to trigger automatic refresh
        queryClient.invalidateQueries({ queryKey: ["/api/campaigns", selectedCampaign, "subscriber-activity"] });
        queryClient.invalidateQueries({ queryKey: ["/api/campaigns", selectedCampaign, "link-activity"] });
        queryClient.invalidateQueries({ queryKey: ["/api/campaigns", selectedCampaign, "report"] });
        
        // Clear the add new forms
        setNewSubscriberEmail("");
        setNewSubscriberOpens(0);
        setNewSubscriberClicks(0);
        setNewLinkLabel("");
        setNewLinkUrl("");
        setNewLinkUniqueClicks(0);
        setNewLinkTotalClicks(0);
      } else {
        const subscriberError = await subscriberResponse.text();
        const linkError = await linkResponse.text();
        console.error('Save errors:', { subscriberError, linkError });
        throw new Error(`Failed to save activity data. Subscriber: ${subscriberError}, Link: ${linkError}`);
      }
    } catch (error) {
      console.error('Error saving activity data:', error);
      showToast('Failed to save activity data. Please try again.', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 lg:block hidden">
          <Sidebar />
        </div>

        <div className="flex-1 lg:ml-64 overflow-auto min-w-0">
          <Header />

          <div className="p-6">
            <div className="mb-6">
              <h1 className="text-3xl font-semibold text-gray-900">Campaign Reports Admin</h1>
              <p className="text-gray-600 mt-2">Manage and configure campaign report metrics</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Campaign Selection */}
              <Card>
                <CardHeader>
                  <CardTitle>Select Campaign</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="campaign-select">Campaign</Label>
                      <select
                        id="campaign-select"
                        className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                        value={selectedCampaign}
                        onChange={(e) => setSelectedCampaign(e.target.value)}
                      >
                        <option value="">Choose a campaign...</option>
                        {campaigns.map((campaign) => (
                          <option key={campaign.id} value={campaign.id}>
                            {campaign.title}
                          </option>
                        ))}
                      </select>
                    </div>

                                         {selectedCampaign && (
                       <div className="pt-4 border-t">
                         <div className="space-y-2">
                           <p className="text-sm text-gray-600">
                             Campaign report data can be viewed directly at{' '}
                             <a 
                               href={`/campaign-report/${selectedCampaign}`}
                               className="text-blue-600 hover:text-blue-800 underline"
                               target="_blank"
                               rel="noopener noreferrer"
                             >
                               /campaign-report/{selectedCampaign}
                             </a>
                           </p>
                         </div>
                       </div>
                     )}
                  </div>
                </CardContent>
              </Card>

              {/* Report Configuration */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Report Configuration</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedCampaign ? (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <Tabs defaultValue="metrics" className="w-full">
                                                     <TabsList className="grid w-full grid-cols-7">
                             <TabsTrigger value="metrics">Metrics</TabsTrigger>
                             <TabsTrigger value="environment">Environment</TabsTrigger>
                             <TabsTrigger value="emailClients">Email Clients</TabsTrigger>
                             <TabsTrigger value="location">Location</TabsTrigger>
                             <TabsTrigger value="subscriberActivity">Subscriber Activity</TabsTrigger>
                             <TabsTrigger value="linkActivity">Link Activity</TabsTrigger>
                             <TabsTrigger value="details">Details</TabsTrigger>
                           </TabsList>

                          <TabsContent value="metrics" className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="totalEmails">Total Emails Sent</Label>
                                <Input
                                  id="totalEmails"
                                  type="number"
                                  value={reportForm.totalEmailsSent}
                                  onChange={(e) => handleInputChange('totalEmailsSent', parseInt(e.target.value) || 0)}
                                />
                              </div>
                              <div>
                                <Label htmlFor="opened">Opened</Label>
                                <Input
                                  id="opened"
                                  type="number"
                                  value={reportForm.opened}
                                  onChange={(e) => handleInputChange('opened', parseInt(e.target.value) || 0)}
                                />
                                <p className="text-sm text-gray-500 mt-1">{percentages.openedPct}%</p>
                              </div>
                              <div>
                                <Label htmlFor="clicked">Clicked</Label>
                                <Input
                                  id="clicked"
                                  type="number"
                                  value={reportForm.clicked}
                                  onChange={(e) => handleInputChange('clicked', parseInt(e.target.value) || 0)}
                                />
                                <p className="text-sm text-gray-500 mt-1">{percentages.clickedPct}%</p>
                              </div>
                              <div>
                                <Label htmlFor="unsubscribed">Unsubscribed</Label>
                                <Input
                                  id="unsubscribed"
                                  type="number"
                                  value={reportForm.unsubscribed}
                                  onChange={(e) => handleInputChange('unsubscribed', parseInt(e.target.value) || 0)}
                                />
                                <p className="text-sm text-gray-500 mt-1">{percentages.unsubPct}%</p>
                              </div>
                              <div>
                                <Label htmlFor="hardBounce">Hard Bounce</Label>
                                <Input
                                  id="hardBounce"
                                  type="number"
                                  value={reportForm.hardBounce}
                                  onChange={(e) => handleInputChange('hardBounce', parseInt(e.target.value) || 0)}
                                />
                                <p className="text-sm text-gray-500 mt-1">{percentages.hardBouncePct}%</p>
                              </div>
                              <div>
                                <Label htmlFor="softBounce">Soft Bounce</Label>
                                <Input
                                  id="softBounce"
                                  type="number"
                                  value={reportForm.softBounce}
                                  onChange={(e) => handleInputChange('softBounce', parseInt(e.target.value) || 0)}
                                />
                                <p className="text-sm text-gray-500 mt-1">{percentages.softBouncePct}%</p>
                              </div>
                              <div>
                                <Label htmlFor="spamComplaints">Spam Complaints</Label>
                                <Input
                                  id="spamComplaints"
                                  type="number"
                                  value={reportForm.spamComplaints}
                                  onChange={(e) => handleInputChange('spamComplaints', parseInt(e.target.value) || 0)}
                                />
                                <p className="text-sm text-gray-500 mt-1">{percentages.spamPct}%</p>
                              </div>
                              <div>
                                <Label htmlFor="forwarded">Forwarded</Label>
                                <Input
                                  id="forwarded"
                                  type="number"
                                  value={reportForm.forwarded}
                                  onChange={(e) => handleInputChange('forwarded', parseInt(e.target.value) || 0)}
                                />
                                <p className="text-sm text-gray-500 mt-1">{percentages.forwardedPct}%</p>
                              </div>
                              <div>
                                <Label htmlFor="socialInteractions">Social Interactions</Label>
                                <Input
                                  id="socialInteractions"
                                  type="number"
                                  value={reportForm.socialInteractions}
                                  onChange={(e) => handleInputChange('socialInteractions', parseInt(e.target.value) || 0)}
                                />
                                <p className="text-sm text-gray-500 mt-1">{percentages.socialPct}%</p>
                              </div>
                            </div>
                          </TabsContent>

                          <TabsContent value="environment" className="space-y-4">
                            <div className="grid grid-cols-3 gap-4">
                              <div>
                                <Label htmlFor="desktopPercentage">Desktop %</Label>
                                <Input
                                  id="desktopPercentage"
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={reportForm.desktopPercentage}
                                  onChange={(e) => handleInputChange('desktopPercentage', parseInt(e.target.value) || 0)}
                                />
                              </div>
                              <div>
                                <Label htmlFor="mobilePercentage">Mobile %</Label>
                                <Input
                                  id="mobilePercentage"
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={reportForm.mobilePercentage}
                                  onChange={(e) => handleInputChange('mobilePercentage', parseInt(e.target.value) || 0)}
                                />
                              </div>
                              <div>
                                <Label htmlFor="webmailPercentage">Webmail %</Label>
                                <Input
                                  id="webmailPercentage"
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={reportForm.webmailPercentage}
                                  onChange={(e) => handleInputChange('webmailPercentage', parseInt(e.target.value) || 0)}
                                />
                              </div>
                            </div>
                            <div className="text-sm text-gray-500">
                              Total: {reportForm.desktopPercentage + reportForm.mobilePercentage + reportForm.webmailPercentage}%
                              {reportForm.desktopPercentage + reportForm.mobilePercentage + reportForm.webmailPercentage !== 100 && (
                                <span className="text-red-500 ml-2">(Should equal 100%)</span>
                              )}
                            </div>
                          </TabsContent>

                          <TabsContent value="emailClients" className="space-y-4">
                            <div className="grid grid-cols-3 gap-4">
                              <div>
                                <Label htmlFor="gmailPercentage">Gmail %</Label>
                                <Input
                                  id="gmailPercentage"
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={reportForm.gmailPercentage}
                                  onChange={(e) => handleInputChange('gmailPercentage', parseInt(e.target.value) || 0)}
                                />
                              </div>
                              <div>
                                <Label htmlFor="outlookPercentage">Outlook %</Label>
                                <Input
                                  id="outlookPercentage"
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={reportForm.outlookPercentage}
                                  onChange={(e) => handleInputChange('outlookPercentage', parseInt(e.target.value) || 0)}
                                />
                              </div>
                              <div>
                                <Label htmlFor="yahooPercentage">Yahoo %</Label>
                                <Input
                                  id="yahooPercentage"
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={reportForm.yahooPercentage}
                                  onChange={(e) => handleInputChange('yahooPercentage', parseInt(e.target.value) || 0)}
                                />
                              </div>
                              <div>
                                <Label htmlFor="appleMailPercentage">Apple Mail %</Label>
                                <Input
                                  id="appleMailPercentage"
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={reportForm.appleMailPercentage}
                                  onChange={(e) => handleInputChange('appleMailPercentage', parseInt(e.target.value) || 0)}
                                />
                              </div>
                              <div>
                                <Label htmlFor="otherClientsPercentage">Other Clients %</Label>
                                <Input
                                  id="otherClientsPercentage"
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={reportForm.otherClientsPercentage}
                                  onChange={(e) => handleInputChange('otherClientsPercentage', parseInt(e.target.value) || 0)}
                                />
                              </div>
                            </div>
                            <div className="text-sm text-gray-500">
                              Total: {reportForm.gmailPercentage + reportForm.outlookPercentage + reportForm.yahooPercentage + reportForm.appleMailPercentage + reportForm.otherClientsPercentage}%
                              {reportForm.gmailPercentage + reportForm.outlookPercentage + reportForm.yahooPercentage + reportForm.appleMailPercentage + reportForm.otherClientsPercentage !== 100 && (
                                <span className="text-red-500 ml-2">(Should equal 100%)</span>
                              )}
                            </div>
                          </TabsContent>



                          <TabsContent value="location" className="space-y-4">
                            <div className="grid grid-cols-3 gap-4">
                              <div>
                                <Label htmlFor="usPercentage">US %</Label>
                                <Input
                                  id="usPercentage"
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={reportForm.usPercentage}
                                  onChange={(e) => handleInputChange('usPercentage', parseInt(e.target.value) || 0)}
                                />
                              </div>
                              <div>
                                <Label htmlFor="ukPercentage">UK %</Label>
                                <Input
                                  id="ukPercentage"
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={reportForm.ukPercentage}
                                  onChange={(e) => handleInputChange('ukPercentage', parseInt(e.target.value) || 0)}
                                />
                              </div>
                              <div>
                                <Label htmlFor="canadaPercentage">Canada %</Label>
                                <Input
                                  id="canadaPercentage"
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={reportForm.canadaPercentage}
                                  onChange={(e) => handleInputChange('canadaPercentage', parseInt(e.target.value) || 0)}
                                />
                              </div>
                              <div>
                                <Label htmlFor="germanyPercentage">Germany %</Label>
                                <Input
                                  id="germanyPercentage"
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={reportForm.germanyPercentage}
                                  onChange={(e) => handleInputChange('germanyPercentage', parseInt(e.target.value) || 0)}
                                />
                              </div>
                              <div>
                                <Label htmlFor="francePercentage">France %</Label>
                                <Input
                                  id="francePercentage"
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={reportForm.francePercentage}
                                  onChange={(e) => handleInputChange('francePercentage', parseInt(e.target.value) || 0)}
                                />
                              </div>
                              <div>
                                <Label htmlFor="otherCountriesPercentage">Other Countries %</Label>
                                <Input
                                  id="otherCountriesPercentage"
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={reportForm.otherCountriesPercentage}
                                  onChange={(e) => handleInputChange('otherCountriesPercentage', parseInt(e.target.value) || 0)}
                                />
                              </div>
                            </div>
                            <div className="text-sm text-gray-500">
                              Total: {reportForm.usPercentage + reportForm.ukPercentage + reportForm.canadaPercentage + reportForm.germanyPercentage + reportForm.francePercentage + reportForm.otherCountriesPercentage}%
                              {reportForm.usPercentage + reportForm.ukPercentage + reportForm.canadaPercentage + reportForm.germanyPercentage + reportForm.francePercentage + reportForm.otherCountriesPercentage !== 100 && (
                                <span className="text-red-500 ml-2">(Should equal 100%)</span>
                              )}
                            </div>
                          </TabsContent>

                                                     <TabsContent value="subscriberActivity" className="space-y-4">
                             <div className="mb-4">
                               <h4 className="font-medium mb-2">Individual Subscriber Activity</h4>
                               <p className="text-sm text-gray-600">Manage individual subscriber opens and clicks for this campaign</p>
                             </div>
                             
                                                           {/* Current subscriber activity */}
                              <div className="mb-4">
                                <div className="flex justify-between items-center mb-3">
                                  <h5 className="font-medium">Current Subscribers</h5>
                                  <div className="flex gap-2 items-center">
                                    <span className="text-sm text-gray-500">
                                      Showing {subscriberActivities.length} total subscribers
                                      {backendSubscriberData.length > 0 && (
                                        <span className="text-green-600 ml-2">✓ Synced with backend</span>
                                      )}
                                      {subscriberLoading && <span className="text-blue-600 ml-2">🔄 Loading...</span>}
                                      {subscriberError && <span className="text-red-600 ml-2">❌ Error: {String(subscriberError)}</span>}
                                    </span>
                                  </div>
                                </div>
                                
                                {/* Debug info */}
                                <div className="mb-3 p-2 bg-gray-100 rounded text-xs">
                                  <strong>Debug Info:</strong>
                                  <div>Backend data count: {backendSubscriberData.length}</div>
                                  <div>Local state count: {subscriberActivities.length}</div>
                                  <div>Selected campaign: {selectedCampaign}</div>
                                </div>
                                
                                <div className="bg-white border rounded-lg overflow-hidden">
                                  <table className="w-full">
                                    <thead className="bg-gray-50">
                                      <tr>
                                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Email</th>
                                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Opens</th>
                                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Clicks</th>
                                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Actions</th>
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                      {getCurrentSubscribers().map((subscriber, index) => {
                                        const globalIndex = (currentSubscriberPage - 1) * subscribersPerPage + index;
                                        return (
                                          <tr key={globalIndex}>
                                            <td className="px-4 py-2 text-sm text-gray-900">{subscriber.email}</td>
                                            <td className="px-4 py-2 text-sm text-gray-900">
                                              <input
                                                type="number"
                                                value={subscriber.opens}
                                                onChange={(e) => updateSubscriber(globalIndex, 'opens', parseInt(e.target.value) || 0)}
                                                className="w-16 px-2 py-1 text-sm border rounded"
                                              />
                                            </td>
                                            <td className="px-4 py-2 text-sm text-gray-900">
                                              <input
                                                type="number"
                                                value={subscriber.clicks}
                                                onChange={(e) => updateSubscriber(globalIndex, 'clicks', parseInt(e.target.value) || 0)}
                                                className="w-16 px-2 py-1 text-sm border rounded"
                                              />
                                            </td>
                                            <td className="px-4 py-2 text-sm">
                                              <Button 
                                                variant="outline" 
                                                size="sm"
                                                onClick={() => removeSubscriber(globalIndex)}
                                                className="text-red-600 hover:text-red-800"
                                              >
                                                Remove
                                              </Button>
                                            </td>
                                          </tr>
                                        );
                                      })}
                                    </tbody>
                                  </table>
                                  
                                  {/* Pagination */}
                                  {totalSubscriberPages > 1 && (
                                    <div className="px-4 py-3 bg-gray-50 border-t flex items-center justify-between">
                                      <div className="text-sm text-gray-700">
                                        Page {currentSubscriberPage} of {totalSubscriberPages}
                                      </div>
                                      <div className="flex gap-1">
                                        <Button
                                          variant="outline"
                                          size="sm"
                                          onClick={() => goToSubscriberPage(currentSubscriberPage - 1)}
                                          disabled={currentSubscriberPage === 1}
                                        >
                                          Previous
                                        </Button>
                                        {Array.from({ length: Math.min(5, totalSubscriberPages) }, (_, i) => {
                                          const page = i + 1;
                                          return (
                                            <Button
                                              key={page}
                                              variant={currentSubscriberPage === page ? "default" : "outline"}
                                              size="sm"
                                              onClick={() => goToSubscriberPage(page)}
                                            >
                                              {page}
                                            </Button>
                                          );
                                        })}
                                        <Button
                                          variant="outline"
                                          size="sm"
                                          onClick={() => goToSubscriberPage(currentSubscriberPage + 1)}
                                          disabled={currentSubscriberPage === totalSubscriberPages}
                                        >
                                          Next
                                        </Button>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>
                             
                             {/* Add new subscriber activity */}
                             <div className="bg-gray-50 p-4 rounded-lg">
                               <h5 className="font-medium mb-3">Add New Subscriber</h5>
                                                                <div className="grid grid-cols-3 gap-4">
                                   <div>
                                     <Label htmlFor="newSubscriberEmail">Email</Label>
                                     <Input
                                       id="newSubscriberEmail"
                                       placeholder="subscriber@example.com"
                                       className="mt-1"
                                       value={newSubscriberEmail}
                                       onChange={(e) => setNewSubscriberEmail(e.target.value)}
                                     />
                                   </div>
                                   <div>
                                     <Label htmlFor="newSubscriberOpens">Opens</Label>
                                     <Input
                                       id="newSubscriberOpens"
                                       type="number"
                                       placeholder="0"
                                       className="mt-1"
                                       value={newSubscriberOpens}
                                       onChange={(e) => setNewSubscriberOpens(parseInt(e.target.value) || 0)}
                                     />
                                   </div>
                                   <div>
                                     <Label htmlFor="newSubscriberClicks">Clicks</Label>
                                     <Input
                                       id="newSubscriberClicks"
                                       type="number"
                                       placeholder="0"
                                       className="mt-1"
                                       value={newSubscriberClicks}
                                       onChange={(e) => setNewSubscriberClicks(parseInt(e.target.value) || 0)}
                                     />
                                   </div>
                                 </div>
                                                                   <Button className="mt-3" size="sm" onClick={addSubscriber}>
                                    Add Subscriber
                                  </Button>
                                  
                              </div>
                            </TabsContent>

                                                       <TabsContent value="linkActivity" className="space-y-4">
                              <div className="mb-4">
                                <h4 className="font-medium mb-2">Link Activity Management</h4>
                                <p className="text-sm text-gray-600">Manage individual link clicks and activity for this campaign</p>
                              </div>
                              
                              {/* Current link activity */}
                              <div className="mb-4">
                                <h5 className="font-medium mb-3">Current Links</h5>
                                
                                {/* Debug info */}
                                <div className="mb-3 p-2 bg-gray-100 rounded text-xs">
                                  <strong>Debug Info:</strong>
                                  <div>Backend data count: {backendLinkData.length}</div>
                                  <div>Local state count: {linkActivities.length}</div>
                                  <div>Selected campaign: {selectedCampaign}</div>
                                  {linkLoading && <span className="text-blue-600">🔄 Loading...</span>}
                                  {linkError && <span className="text-red-600">❌ Error: {String(linkError)}</span>}
                                </div>
                                
                                <div className="bg-white border rounded-lg overflow-hidden">
                                  <table className="w-full">
                                    <thead className="bg-gray-50">
                                      <tr>
                                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Label</th>
                                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">URL</th>
                                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Unique Clicks</th>
                                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Total Clicks</th>
                                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Actions</th>
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                                                           {linkActivities.map((link, index) => (
                                       <tr key={index}>
                                         <td className="px-4 py-2 text-sm text-gray-900">{link.label}</td>
                                         <td className="px-4 py-2 text-sm text-gray-900">{link.url}</td>
                                         <td className="px-4 py-2 text-sm text-gray-900">
                                           <input
                                             type="number"
                                             value={link.uniqueClicks}
                                             onChange={(e) => updateLink(index, 'uniqueClicks', parseInt(e.target.value) || 0)}
                                             className="w-16 px-2 py-1 text-sm border rounded"
                                           />
                                         </td>
                                         <td className="px-4 py-2 text-sm text-gray-900">
                                           <input
                                             type="number"
                                             value={link.totalClicks}
                                             onChange={(e) => updateLink(index, 'totalClicks', parseInt(e.target.value) || 0)}
                                             className="w-16 px-2 py-1 text-sm border rounded"
                                           />
                                         </td>
                                         <td className="px-4 py-2 text-sm">
                                           <Button 
                                             variant="outline" 
                                             size="sm"
                                             onClick={() => removeLink(index)}
                                             className="text-red-600 hover:text-red-800"
                                           >
                                             Remove
                                           </Button>
                                         </td>
                                       </tr>
                                     ))}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                              
                              {/* Add new link activity */}
                              <div className="bg-gray-50 p-4 rounded-lg">
                                <h5 className="font-medium mb-3">Add New Link</h5>
                                                                 <div className="grid grid-cols-4 gap-4">
                                   <div>
                                     <Label htmlFor="newLinkLabel">Link Label</Label>
                                     <Input
                                       id="newLinkLabel"
                                       placeholder="Main CTA"
                                       className="mt-1"
                                       value={newLinkLabel}
                                       onChange={(e) => setNewLinkLabel(e.target.value)}
                                     />
                                   </div>
                                   <div>
                                     <Label htmlFor="newLinkUrl">Link URL</Label>
                                     <Input
                                       id="newLinkUrl"
                                       placeholder="https://example.com"
                                       className="mt-1"
                                       value={newLinkUrl}
                                       onChange={(e) => setNewLinkUrl(e.target.value)}
                                     />
                                   </div>
                                   <div>
                                     <Label htmlFor="newLinkUniqueClicks">Unique Clicks</Label>
                                     <Input
                                       id="newLinkUniqueClicks"
                                       type="number"
                                       placeholder="0"
                                       className="mt-1"
                                       value={newLinkUniqueClicks}
                                       onChange={(e) => setNewLinkUniqueClicks(parseInt(e.target.value) || 0)}
                                     />
                                   </div>
                                   <div>
                                     <Label htmlFor="newLinkTotalClicks">Total Clicks</Label>
                                     <Input
                                       id="newLinkTotalClicks"
                                       type="number"
                                       placeholder="0"
                                       className="mt-1"
                                       value={newLinkTotalClicks}
                                       onChange={(e) => setNewLinkTotalClicks(parseInt(e.target.value) || 0)}
                                     />
                                   </div>
                                 </div>
                                 <Button className="mt-3" size="sm" onClick={addLink}>
                                   Add Link
                                 </Button>
                              </div>
                            </TabsContent>

                                                     <TabsContent value="details" className="space-y-4">
                             <div>
                               <Label htmlFor="emailSubject">Email Subject</Label>
                               <Input
                                 id="emailSubject"
                                 value={reportForm.emailSubject}
                                 onChange={(e) => handleInputChange('emailSubject', e.target.value)}
                               />
                             </div>
                             <div>
                               <Label htmlFor="emailSender">Email Sender</Label>
                               <Input
                                 id="emailSender"
                                 value={reportForm.emailSender}
                                 onChange={(e) => handleInputChange('emailSender', e.target.value)}
                               />
                             </div>
                             <div>
                               <Label htmlFor="emailLanguage">Language</Label>
                               <select
                                 id="emailLanguage"
                                 className="w-full p-2 border border-gray-300 rounded-md"
                                 value={reportForm.emailLanguage}
                                 onChange={(e) => handleInputChange('emailLanguage', e.target.value)}
                               >
                                 <option value="English">English</option>
                                 <option value="Spanish">Spanish</option>
                                 <option value="French">French</option>
                                 <option value="German">German</option>
                                 <option value="Italian">Italian</option>
                               </select>
                             </div>
                             
                             {/* Template Image Upload */}
                             <div className="pt-4 border-t">
                               <Label htmlFor="templateImage">Email Template Image</Label>
                               <div className="mt-2 space-y-3">
                                 <div className="flex items-center gap-3">
                                   <input
                                     ref={fileInputRef}
                                     type="file"
                                     accept="image/*"
                                     className="flex-1 px-3 py-2 text-sm border rounded"
                                     onChange={handleFileChange}
                                   />
                                   <Button 
                                     variant="outline" 
                                     size="sm"
                                     onClick={handleUploadTemplate}
                                     disabled={!selectedFile}
                                   >
                                     Upload Template
                                   </Button>
                                 </div>
                                 <div className="text-sm text-gray-500">
                                   Upload a PNG, JPG, or GIF image of your email template. Recommended size: 600x800px
                                 </div>
                                 {reportForm.templateImageUrl && (
                                   <div className="mt-2">
                                     <Label>Current Template:</Label>
                                     <img 
                                       src={reportForm.templateImageUrl} 
                                       alt="Email Template" 
                                       className="mt-1 max-w-xs border rounded"
                                     />
                                   </div>
                                 )}
                               </div>
                             </div>
                           </TabsContent>
                        </Tabs>

                        <div className="flex gap-3 pt-4 border-t">
                          <Button type="submit" disabled={updateReportMutation.isPending}>
                            <Save className="w-4 h-4 mr-2" />
                            {updateReportMutation.isPending ? "Saving..." : "Save Changes"}
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => window.location.reload()}
                          >
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Reset
                          </Button>
                        </div>
                        
                        {/* Debug section - remove in production */}
                        <div className="mt-4 p-3 bg-gray-100 rounded text-xs">
                          <strong>Debug Info:</strong>
                          <div>Campaign ID: {reportForm.campaignId}</div>
                          <div>Report ID: {reportForm.id || 'None'}</div>
                          <div>Total Emails: {reportForm.totalEmailsSent}</div>
                          <div>Opened: {reportForm.opened} | Clicked: {reportForm.clicked}</div>
                          <div>Desktop: {reportForm.desktopPercentage}% | Mobile: {reportForm.mobilePercentage}% | Webmail: {reportForm.webmailPercentage}%</div>
                          <div>Gmail: {reportForm.gmailPercentage}% | Outlook: {reportForm.outlookPercentage}% | Yahoo: {reportForm.yahooPercentage}%</div>
                          <div>US: {reportForm.usPercentage}% | UK: {reportForm.ukPercentage}% | Canada: {reportForm.canadaPercentage}%</div>
                        </div>
                      </form>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        Select a campaign to configure its report
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
