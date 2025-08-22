import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { ChevronLeft, Settings, User, Shield, Globe, Mail, Zap, Bell, CreditCard, Link } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { useLocation } from 'wouter';

const AccountSettings = () => {
  const [, setLocation] = useLocation();
  const [activeSection, setActiveSection] = useState('account-settings');
  const [activeTab, setActiveTab] = useState('company-profile');
  const [activeBillingTab, setActiveBillingTab] = useState('plan');
  const [activeUsersTab, setActiveUsersTab] = useState('users');
  const [mailerliteBranding, setMailerliteBranding] = useState(true);

  const sidebarItems = [
    { id: 'account-settings', icon: Settings, label: 'Account settings', active: activeSection === 'account-settings' },
    { id: 'plan-billing', icon: CreditCard, label: 'Plan and billing', active: activeSection === 'plan-billing' },
    { id: 'users', icon: User, label: 'Users', active: activeSection === 'users' },
    { id: 'domains', icon: Globe, label: 'Domains', active: activeSection === 'account-settings' && activeTab === 'domains', spaceBefore: true },
    { id: 'subscribe-settings', icon: Mail, label: 'Subscribe settings', active: activeSection === 'subscribe-settings' },
    { id: 'unsubscribe-settings', icon: Shield, label: 'Unsubscribe settings', active: activeSection === 'unsubscribe-settings' },
    { id: 'preference-center', icon: Settings, label: 'Preference center', active: activeSection === 'preference-center' },
    { id: 'email-notifications', icon: Bell, label: 'Email notifications', active: activeSection === 'email-notifications' },
    { id: 'transactional-email', icon: Zap, label: 'Transactional ema...', hasArrow: true, active: activeSection === 'transactional-email' }
  ];

  const tabs = [
    { id: 'company-profile', label: 'Company profile' },
    { id: 'default-settings', label: 'Default settings' },
    { id: 'domains', label: 'Domains' },
    { id: 'ecommerce-integration', label: 'E-commerce integration' },
    { id: 'link-tracking', label: 'Link tracking' }
  ];

  const renderCompanyProfile = () => (
    <div className="space-y-8">
      {/* Organization information */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Organization information</h3>
        <p className="text-sm text-gray-600 mb-6">
          The following information will help us automatically build your email footers to comply with the CAN-SPAM act and international anti-spam laws.
        </p>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Company/organization name</label>
            <Input defaultValue="Great Daily Blog" />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Website URL</label>
            <Input defaultValue="https://greatdailyblogs.com/" />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
            <Input defaultValue="9 Saint Andrews Ct" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
              <Input defaultValue="Old Westbury" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
              <Select defaultValue="usa">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="usa">United States of America</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Zip / Postal Code</label>
              <Input defaultValue="11568" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
              <Select defaultValue="ny">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ny">New York</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Time */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Time</h3>
        <p className="text-sm text-gray-600 mb-4">Current time in time zone: 2025-08-22 03:03:49</p>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Time zone</label>
            <Select defaultValue="utc">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="utc">UTC (+00:00)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Time format</label>
            <Select defaultValue="24h">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">2025-08-22 08:03:18</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* MailerLite branding */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">MailerLite branding</h3>
        <p className="text-sm text-gray-600 mb-4">Appears at the bottom of your emails, forms and landing pages.</p>
        
        <div className="flex items-center space-x-3">
          <Switch 
            checked={mailerliteBranding}
            onCheckedChange={setMailerliteBranding}
            className="data-[state=checked]:bg-green-600"
          />
          <span className="text-sm text-gray-700">Enable MailerLite branding</span>
        </div>
      </div>

      <div className="flex justify-end">
        <Button className="bg-green-600 hover:bg-green-700 text-white">Save changes</Button>
      </div>
    </div>
  );

  const renderDefaultSettings = () => (
    <div className="space-y-8">
      {/* Default sender */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Default sender</h3>
        <p className="text-sm text-gray-600 mb-6">
          This will be displayed in the "From" field of your recipient's email client. We recommend using your own email and name.
        </p>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sender name</label>
            <Input defaultValue="Great Daily Blog" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sender email</label>
            <Input defaultValue="newsletter@greatdailyblog.com" />
          </div>
        </div>
      </div>

      {/* Add recipient's name */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Add recipient's name</h3>
        <p className="text-sm text-gray-600 mb-4">
          If enabled, the recipient's name will be displayed in the "To" field of their email client.
        </p>
      </div>

      {/* Default logo */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Default logo</h3>
        <p className="text-sm text-gray-600 mb-4">
          This logo will be displayed anywhere you have a logo placeholder in campaigns or landing pages.
        </p>
        
        <div className="bg-gray-50 p-4 rounded-lg mb-4">
          <div className="flex items-center justify-between">
            <div className="text-orange-500 text-2xl font-bold">GDB</div>
            <Button variant="outline" size="sm">Remove image</Button>
          </div>
        </div>
        
        <p className="text-sm text-gray-600 mb-4">
          Force-update logo in drafts, ongoing automation emails and published landing pages.
        </p>
      </div>

      {/* Brand settings */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Brand settings</h3>
        <p className="text-sm text-gray-600 mb-6">
          Provided settings will be applied on elements used in campaigns created with a new drag&drop email builder.
        </p>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Font family</label>
            <Select defaultValue="inter">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="inter">Inter</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Primary color</label>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-500 rounded"></div>
                <Input defaultValue="#2CB191" className="flex-1" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Secondary color</label>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-black rounded"></div>
                <Input defaultValue="#000000" className="flex-1" />
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Heading color</label>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-black rounded"></div>
                <Input defaultValue="#000000" className="flex-1" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Text color</label>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-500 rounded"></div>
                <Input defaultValue="#515856" className="flex-1" />
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Border color</label>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gray-300 rounded"></div>
              <Input defaultValue="#EAECED" className="flex-1" />
            </div>
          </div>
        </div>
      </div>

      {/* Tracking options */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Tracking options</h3>
        <p className="text-sm text-gray-600 mb-4">
          Choose which metrics you would like to track in future campaigns. <a href="#" className="text-blue-600">Learn more about tracking options.</a>
        </p>
        
        <div className="border-b border-gray-200 mb-4">
          <div className="flex space-x-8">
            <button className="pb-3 px-1 border-b-2 border-green-600 text-green-600 font-medium text-sm">Campaigns</button>
            <button className="pb-3 px-1 text-gray-500 text-sm">Automations</button>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-green-500 rounded-sm flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-sm"></div>
            </div>
            <div>
              <div className="font-medium text-sm">Track opens</div>
              <div className="text-sm text-gray-500">Track opens with an invisible beacon embedded in your emails.</div>
            </div>
          </div>
          
          <div className="ml-7 space-y-2">
            <div className="font-medium text-sm">Google Analytics tracking</div>
            <div className="text-sm text-gray-500">Track the links clicked in your campaign with Google Analytics.</div>
          </div>
        </div>
      </div>

      {/* Social links */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Social links</h3>
        <p className="text-sm text-gray-600 mb-4">
          These links will be automatically used when you add social link blocks in emails and landing pages.
        </p>
        
        <Button className="bg-green-600 hover:bg-green-700 text-white mb-4">Add a social link</Button>
        
        <p className="text-sm text-gray-600">
          Force-update social links in drafts, ongoing automation emails, templates and published landing pages.
        </p>
      </div>

      {/* Company details and unsubscribe disclaimer */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Company details and unsubscribe disclaimer</h3>
        <p className="text-sm text-gray-600 mb-4">
          This information will be automatically embedded in your email and landing page footers.
        </p>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Company details</label>
            <div className="border rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Button variant="ghost" size="sm" className="p-1"><strong>B</strong></Button>
                <Button variant="ghost" size="sm" className="p-1"><em>I</em></Button>
                <Button variant="ghost" size="sm" className="p-1"><u>U</u></Button>
                <Button variant="ghost" size="sm" className="p-1">S</Button>
                <Button variant="ghost" size="sm" className="p-1">≡</Button>
                <Button variant="ghost" size="sm" className="p-1">🔗</Button>
              </div>
              <div className="text-sm">
                <div>9 Saint Andrews Ct, Old Westbury</div>
                <div>United States of America</div>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">Add your company profile information.</p>
            <div className="flex items-center space-x-2 mt-2">
              <input type="checkbox" className="rounded" />
              <span className="text-sm">Automatically generate a footer from the company details.</span>
            </div>
            <div className="flex items-center space-x-2 mt-2">
              <input type="checkbox" className="rounded" />
              <span className="text-sm">Force-update company details in drafts, ongoing automation emails, templates and published landing pages.</span>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email unsubscribe disclaimer</label>
            <div className="border rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Button variant="ghost" size="sm" className="p-1"><strong>B</strong></Button>
                <Button variant="ghost" size="sm" className="p-1"><em>I</em></Button>
                <Button variant="ghost" size="sm" className="p-1"><u>U</u></Button>
                <Button variant="ghost" size="sm" className="p-1">S</Button>
                <Button variant="ghost" size="sm" className="p-1">≡</Button>
                <Button variant="ghost" size="sm" className="p-1">🔗</Button>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">Inform subscribers about your opt-out process.</p>
            
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Email unsubscribe link text</label>
              <Input placeholder="Add a call to action text that links to the unsubscribe page." />
            </div>
            
            <p className="text-sm text-gray-600 mt-2">
              Force-update the unsubscribe disclaimer and link text in drafts, ongoing automation emails and templates.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button className="bg-green-600 hover:bg-green-700 text-white">Save changes</Button>
      </div>
    </div>
  );

  const renderDomains = () => (
    <div className="space-y-8">
      {/* Sending domains */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Sending domains</h3>
          <Button className="bg-green-600 hover:bg-green-700 text-white">Add domain</Button>
        </div>
        <p className="text-sm text-gray-600 mb-6">
          Manage your sending domains. Need help? Learn more about <a href="#" className="text-blue-600">verification and authentication</a> or <a href="#" className="text-blue-600">custom domains</a>.
        </p>
        
        <div className="bg-white border rounded-lg overflow-hidden">
          <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 font-medium text-sm text-gray-700">
            <div>Domain</div>
            <div>Status</div>
          </div>
          <div className="p-4 text-center text-gray-500">
            No sending domains.
          </div>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="text-blue-600">ℹ️</div>
              <span className="text-sm">Learn how a dedicated sending domain can protect your brand's reputation.</span>
            </div>
            <Button variant="outline" size="sm">Buy a new domain</Button>
          </div>
        </div>
        
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="text-orange-600">⚠️</div>
              <span className="text-sm">Custom domains are included in Paid plans.</span>
            </div>
            <Button variant="outline" size="sm">Upgrade your plan</Button>
          </div>
        </div>
      </div>

      {/* Sites */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Sites</h3>
          <Button className="bg-green-600 hover:bg-green-700 text-white">Add domain</Button>
        </div>
        <p className="text-sm text-gray-600 mb-6">
          Create websites or landing pages using your own domain. Learn <a href="#" className="text-blue-600">how to add custom domains</a>.
        </p>
        
        <div className="bg-white border rounded-lg overflow-hidden">
          <div className="grid grid-cols-4 gap-4 p-4 bg-gray-50 font-medium text-sm text-gray-700">
            <div>Domain</div>
            <div>Status</div>
            <div>SSL 🛈</div>
            <div>Site</div>
          </div>
          <div className="p-4 text-center text-gray-500">
            No custom domains.
          </div>
        </div>
      </div>
    </div>
  );

  const renderEcommerceIntegration = () => (
    <div className="py-16 text-center">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">No integrations to show</h3>
      <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
        To learn more about our integration providers, how each one works, and how to connect them, visit the integration page in the main menu or click below.
      </p>
      <Button className="bg-green-600 hover:bg-green-700 text-white">Visit integrations page</Button>
    </div>
  );

  const renderLinkTracking = () => (
    <div className="space-y-8">
      {/* Add UTM tags */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Add UTM tags</h3>
        <p className="text-sm text-gray-600 mb-6">
          Enable tracking newsletter traffic on analytics platforms by configuring URL tracking parameters to all links in emails.
        </p>
        
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">Campaign source</label>
              <Button variant="outline" size="sm">Insert personalization</Button>
            </div>
            <Input defaultValue="newsletter" />
            <p className="text-sm text-gray-500 mt-1">Added to your links as utm_source</p>
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">Campaign medium</label>
              <Button variant="outline" size="sm">Insert personalization</Button>
            </div>
            <Input defaultValue="email" />
            <p className="text-sm text-gray-500 mt-1">Added to your links as utm_medium</p>
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">Campaign name</label>
              <Button variant="outline" size="sm">Insert personalization</Button>
            </div>
            <Input defaultValue="{$campaign_subject}" />
            <p className="text-sm text-gray-500 mt-1">Added to your links as utm_campaign</p>
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">Campaign term</label>
              <Button variant="outline" size="sm">Insert personalization</Button>
            </div>
            <Input defaultValue="{$campaign_date}" />
            <p className="text-sm text-gray-500 mt-1">Added to your links as utm_term</p>
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">Campaign content</label>
              <Button variant="outline" size="sm">Insert personalization</Button>
            </div>
            <Input />
            <p className="text-sm text-gray-500 mt-1">Added to your links as utm_content</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button className="bg-green-600 hover:bg-green-700 text-white">Save changes</Button>
      </div>
    </div>
  );

  const renderPlanBilling = () => (
    <div className="space-y-8">
      {/* Plan and billing tabs */}
      <div className="border-b border-gray-200">
        <div className="flex space-x-8">
          {['plan', 'billing-information', 'payment-methods', 'invoices'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveBillingTab(tab)}
              className={`pb-3 px-1 text-sm font-medium border-b-2 ${
                activeBillingTab === tab
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab === 'plan' ? 'Plan' : 
               tab === 'billing-information' ? 'Billing information' :
               tab === 'payment-methods' ? 'Payment methods' : 'Invoices'}
            </button>
          ))}
        </div>
      </div>

      {activeBillingTab === 'plan' && (
        <div className="space-y-8">
          <div className="bg-white rounded-lg p-8 border border-gray-200">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="mb-6">
                  <h3 className="text-sm text-gray-600 mb-2">Plan</h3>
                  <h4 className="text-3xl font-bold text-gray-900 mb-2">Free</h4>
                  <p className="text-sm text-gray-600 mb-4">Up to 1,000 subscribers, 12,000 emails.</p>
                  <Button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 text-sm rounded">
                    Upgrade →
                  </Button>
                </div>
                
                <div className="mt-8">
                  <Button variant="link" className="text-blue-600 p-0 text-sm hover:underline">
                    ← Usage details
                  </Button>
                </div>
              </div>

              <div className="border-l border-gray-200 pl-8">
                <div className="mb-6">
                  <h3 className="text-sm text-gray-600 mb-2">Annual cost</h3>
                  <h4 className="text-3xl font-bold text-gray-900">$0</h4>
                </div>
              </div>
            </div>
          </div>

          {/* Usage Statistics */}
          <div className="bg-white rounded-lg p-8 border border-gray-200">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-sm text-gray-600 mb-2">Subscribers used</h4>
                <div className="text-2xl font-bold text-gray-900 mb-2">15,524 <span className="text-sm font-normal text-gray-500">(155.2%)</span></div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{width: '100%'}}></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <div className="flex items-center">
                    <span className="mr-1">👤</span>
                  </div>
                  <span>1,000</span>
                </div>
              </div>

              <div className="border-l border-gray-200 pl-8">
                <h4 className="text-sm text-gray-600 mb-2">Monthly emails</h4>
                <div className="text-2xl font-bold text-gray-900 mb-2">0 <span className="text-sm font-normal text-gray-500">(0%)</span></div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{width: '0%'}}></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <div className="flex items-center">
                    <span className="mr-1">✉️</span>
                  </div>
                  <span>12,000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeBillingTab === 'invoices' && (
        <div>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-4">
            <div className="text-orange-800 text-sm">⚠️ Your account has been suspended and will be terminated.</div>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
            <div className="text-orange-800 text-sm">⚠️ You have exceeded your plan's subscriber limit.</div>
          </div>
          
          <div className="bg-white border rounded-lg overflow-hidden">
            <div className="grid grid-cols-5 gap-4 p-4 bg-gray-50 font-medium text-sm text-gray-700">
              <div>Date</div>
              <div>Description</div>
              <div>Status</div>
              <div>Payment</div>
              <div>Amount</div>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-5 gap-4 items-center">
                <div className="text-sm text-gray-900">2025-03-24</div>
                <div className="text-sm text-gray-900">Advanced monthly plan (15,000 - 20,000 subscribers)</div>
                <div><span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Paid</span></div>
                <div className="text-sm text-gray-700">Credit Card</div>
                <div className="text-sm text-gray-900 font-medium">195.53 USD ⬇</div>
              </div>
            </div>
          </div>
        </div>
      )}


    </div>
  );

  const renderUsers = () => (
    <div className="space-y-8">
      {/* Users tabs */}
      <div className="border-b border-gray-200">
        <div className="flex space-x-8">
          {['users', 'security'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveUsersTab(tab)}
              className={`pb-3 px-1 text-sm font-medium border-b-2 ${
                activeUsersTab === tab
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab === 'users' ? 'Users' : 'Security'}
            </button>
          ))}
        </div>
      </div>

      {activeUsersTab === 'users' && (
        <div className="space-y-6">
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="text-orange-800 text-sm">⚠️ You can not add more users in your current plan.</div>
              <Button variant="outline" size="sm">Upgrade your plan</Button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Active users</h3>
            
            <div className="bg-white border rounded-lg p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-gray-500" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">Omar Altiq</div>
                  <div className="text-sm text-gray-500">✉️ pimepatricads@gmail.com</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-700">👤 Administrator</div>
                  <div className="text-sm text-gray-500">🔒 2FA disabled</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeUsersTab === 'security' && (
        <div className="space-y-6">
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="text-orange-800 text-sm">⚠️ You can not add more users in your current plan.</div>
              <Button variant="outline" size="sm">Upgrade your plan</Button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Two-factor authentication</h3>
            <p className="text-sm text-gray-600 mb-4">
              Two-factor authentication (2FA) is a security process that enhances MailerLite account safety with dual ID verification.
            </p>
          </div>
        </div>
      )}
    </div>
  );

  const renderPreferenceCenter = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-8">
        <div className="bg-gray-100 p-8 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <div className="bg-white p-6 rounded-lg shadow-sm border max-w-sm mx-auto">
              <div className="bg-gray-800 text-white p-2 rounded-t text-xs mb-4">
                <div className="flex items-center justify-between">
                  <span>Categories</span>
                  <span>Settings</span>
                  <span className="bg-green-600 px-2 py-1 rounded text-xs">Subscribe</span>
                </div>
              </div>
              <div className="space-y-3 text-left text-xs">
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span>News</span>
                  <input type="checkbox" className="rounded" />
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span>Sales</span>
                  <input type="checkbox" className="rounded" />
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span>Updates</span>
                  <input type="checkbox" className="rounded" />
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span>Events</span>
                  <input type="checkbox" className="rounded" />
                </div>
              </div>
              <div className="mt-4">
                <div className="bg-green-600 text-white p-2 rounded text-center text-xs font-medium">
                  UPDATE PREFERENCES
                </div>
              </div>
              <div className="mt-4 text-xs text-gray-500 text-center">
                <span>Update preferences</span>
              </div>
              <div className="mt-2">
                <div className="bg-gray-200 p-1 rounded text-center text-xs">
                  Done!
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <div className="bg-orange-100 border border-orange-300 rounded p-3 mb-6">
            <span className="text-orange-800 text-sm font-medium">Advanced plan only</span>
          </div>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Create your preference center</h3>
          <p className="text-gray-600 mb-6">
            Build a powerful preference center. Allow recipients update their subscription details and 
            use interactive forms to gather recipients feedback.
          </p>
          
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-green-600 mr-2">•</span>
              Let subscribers update their subscription details.
            </li>
            <li className="flex items-start">
              <span className="text-green-600 mr-2">•</span>
              Add interactive forms to gather recipients feedback.
            </li>
            <li className="flex items-start">
              <span className="text-green-600 mr-2">•</span>
              Improve your campaigns content with received feedback.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );

  const renderEmailNotifications = () => {
    const [activeNotificationTab, setActiveNotificationTab] = useState('subscriber-notifications');
    
    return (
      <div className="space-y-8">
        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex space-x-8">
            {[
              { id: 'subscriber-notifications', label: 'Subscriber notifications' },
              { id: 'activity-notifications', label: 'Activity notifications' },
              { id: 'billing-notifications', label: 'Billing notifications' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveNotificationTab(tab.id)}
                className={`pb-3 px-1 text-sm font-medium border-b-2 ${
                  activeNotificationTab === tab.id
                    ? 'border-green-600 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeNotificationTab === 'subscriber-notifications' && (
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Subscriber notifications one by one</h3>
              <p className="text-sm text-gray-600 mb-6">
                Get quick email alerts when subscribers join or unsubscribe. For adding multiple email addresses, separate them by a comma.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Send subscribe notifications to</label>
                  <Input className="mb-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Send unsubscribe notifications to</label>
                  <Input className="mb-2" />
                </div>
              </div>
              
              <div className="mt-4">
                <p className="text-sm text-gray-600">
                  Send the notifications when subscribers join <button className="text-blue-600 underline">any group</button> <button className="text-blue-600">Change</button>
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Daily summary</h3>
              <p className="text-sm text-gray-600 mb-4">
                Get an end-of-the-day summary of subscribe and unsubscribe activity.
              </p>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Send daily summary to</label>
                <Input className="mb-2" />
              </div>
            </div>
          </div>
        )}

        {activeNotificationTab === 'activity-notifications' && (
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Monthly account activity</h3>
              <p className="text-sm text-gray-600 mb-4">
                Get monthly summary of new subscribers and account stats.
              </p>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Send monthly summary to</label>
                <Input className="mb-2" />
                <p className="text-xs text-gray-500">Additional email addresses must be separated by a comma.</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sent campaigns notifications</h3>
              <p className="text-sm text-gray-600 mb-4">
                Get confirmation email when campaign is sent.
              </p>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Send notifications to</label>
                <Input className="mb-2" />
                <p className="text-xs text-gray-500">Additional email addresses must be separated by a comma.</p>
              </div>
            </div>

            <div className="flex justify-end">
              <Button className="bg-green-600 hover:bg-green-700 text-white">Save changes</Button>
            </div>
          </div>
        )}

        {activeNotificationTab === 'billing-notifications' && (
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Billing notifications</h3>
              <p className="text-sm text-gray-600 mb-4">
                Get emails about subscription updates.
              </p>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Send billing notifications to</label>
                <Input className="mb-2" />
                <p className="text-xs text-gray-500">Additional email addresses must be separated by a comma.</p>
              </div>
            </div>

            <div className="flex justify-end">
              <Button className="bg-green-600 hover:bg-green-700 text-white">Save changes</Button>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'account-settings':
        return (
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Account settings</h1>
            {/* Tabs */}
            <div className="border-b border-gray-200 mb-8">
              <div className="flex space-x-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-3 px-1 text-sm font-medium border-b-2 ${
                      activeTab === tab.id
                        ? 'border-green-600 text-green-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            {renderTabContent()}
          </div>
        );
      case 'plan-billing':
        return (
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Plan and Billing</h1>
            {renderPlanBilling()}
          </div>
        );
      case 'users':
        return (
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Users</h1>
            {renderUsers()}
          </div>
        );
      case 'preference-center':
        return (
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Preference center</h1>
            {renderPreferenceCenter()}
          </div>
        );
      case 'email-notifications':
        return (
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Notifications</h1>
            {renderEmailNotifications()}
          </div>
        );
      default:
        return (
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Account settings</h1>
            {renderTabContent()}
          </div>
        );
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'company-profile':
        return renderCompanyProfile();
      case 'default-settings':
        return renderDefaultSettings();
      case 'domains':
        return renderDomains();
      case 'ecommerce-integration':
        return renderEcommerceIntegration();
      case 'link-tracking':
        return renderLinkTracking();
      default:
        return renderCompanyProfile();
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Settings Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Back to Dashboard */}
        <div className="p-4 border-b border-gray-200">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setLocation('/dashboard')}
            className="flex items-center space-x-2 text-gray-600"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </Button>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 p-4">
          {sidebarItems.map((item, index) => (
            <div key={item.id} className={`${item.spaceBefore ? 'mt-16' : index > 0 ? 'mt-1' : ''}`}>
              <div
                onClick={() => {
                  if (item.id === 'domains') {
                    setActiveSection('account-settings');
                    setActiveTab('domains');
                  } else {
                    setActiveSection(item.id);
                  }
                }}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm cursor-pointer ${
                  item.active 
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span className="flex-1">{item.label}</span>
                {item.hasArrow && <span className="text-gray-400">→</span>}
              </div>
            </div>
          ))}
        </nav>
        
        {/* Partner offers */}
        <div className="p-4 border-t border-gray-200">
          <div className="text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Zap className="h-4 w-4 text-blue-500" />
              <span>Partner offers</span>
            </div>
            <div className="mt-1 text-xs">Refer a friend ↓</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col flex-1 min-h-0">
        <Header />
        
        <main className="flex-1 overflow-y-auto">
          <div className="p-6">
            <div className="max-w-4xl mx-auto">
              {/* Section Content */}
              {renderSectionContent()}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AccountSettings;