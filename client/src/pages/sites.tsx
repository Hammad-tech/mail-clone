import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Globe, Eye, Users, Calendar } from 'lucide-react';

export default function Sites() {
  const tabs = [
    { label: 'Landing pages', count: 0 },
    { label: 'Websites', count: 1 }
  ];
  const [active, setActive] = useState(0);

  // Example data for websites
  const websites = [
    {
      id: '1',
      name: 'loopstax',
      created: '2025-07-27',
      subscribed: 0,
      views: 0,
      image: 'https://images.unsplash.com/photo-1584697964404-afb7ae97f2f4?auto=format&fit=crop&w=600&q=60'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Sites</h1>
          <Button className="bg-brand text-white hover:bg-brand-dark">
            <Plus className="w-4 h-4 mr-2" />
            Create Site
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 border-b border-gray-200">
          {tabs.map((tab, idx) => (
            <button
              key={tab.label}
              onClick={() => setActive(idx)}
              className={`py-3 px-4 text-sm font-medium whitespace-nowrap flex items-center space-x-2 ${
                active === idx
                  ? 'border-b-2 border-brand text-brand'
                  : 'text-gray-500 hover:text-brand hover:border-gray-300'
              }`}
            >
              <span>{tab.label}</span>
              <Badge variant="secondary" className="text-xs">
                {tab.count}
              </Badge>
            </button>
          ))}
        </div>

        {active === 0 ? (
          // Landing pages tab content
          <Card className="border-0 shadow-sm">
            <CardContent className="p-8">
              <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-6 lg:space-y-0 lg:space-x-8">
                {/* Hero image */}
                <div className="flex-1 hidden lg:block">
                  <div 
                    className="w-full h-64 bg-cover bg-center rounded-lg"
                    style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60)' }}
                  ></div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Create your first landing page
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Engage new people and collect more sign‑ups using landing pages features and templates.
                  </p>
                  
                  <ul className="space-y-3 text-gray-700 mb-8">
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-brand rounded-full mt-2 flex-shrink-0"></div>
                      <span>Signup forms to gather email addresses</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-brand rounded-full mt-2 flex-shrink-0"></div>
                      <span>Content blocks to build interest</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-brand rounded-full mt-2 flex-shrink-0"></div>
                      <span>Newsletter archives to promote content</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-brand rounded-full mt-2 flex-shrink-0"></div>
                      <span>Contact forms to collect information</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-brand rounded-full mt-2 flex-shrink-0"></div>
                      <span>Surveys and other blocks to drive engagement</span>
                    </li>
                  </ul>

                  <div className="flex space-x-4">
                    <Button className="bg-brand text-white hover:bg-brand-dark">
                      Create
                    </Button>
                    <Button variant="outline">
                      Learn more
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          // Websites tab content
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <input type="checkbox" className="rounded border-gray-300" />
                <span className="text-sm text-gray-600">Select all</span>
              </div>
              <Button className="bg-brand text-white hover:bg-brand-dark">
                Create site
              </Button>
            </div>

            {websites.map((site) => (
              <Card key={site.id} className="border border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
                    {/* Site preview */}
                    <div className="flex items-start space-x-4 flex-1">
                      <div 
                        className="w-24 h-16 bg-cover bg-center rounded-md border border-gray-200"
                        style={{ backgroundImage: `url(${site.image})` }}
                      ></div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">{site.name}</h3>
                        <div className="flex items-center space-x-1 text-sm text-gray-500 mb-2">
                          <Calendar className="w-4 h-4" />
                          <span>Created {site.created}</span>
                        </div>
                        <Button variant="outline" size="sm">
                          <Globe className="w-4 h-4 mr-1" />
                          Overview
                        </Button>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex space-x-8">
                      <div className="text-center">
                        <div className="flex items-center space-x-1 text-sm text-gray-500 mb-1">
                          <Users className="w-4 h-4" />
                          <span>Subscribed</span>
                        </div>
                        <p className="text-lg font-semibold text-gray-900">{site.subscribed}</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center space-x-1 text-sm text-gray-500 mb-1">
                          <Eye className="w-4 h-4" />
                          <span>Views</span>
                        </div>
                        <p className="text-lg font-semibold text-gray-900">{site.views}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Pagination */}
            <div className="flex justify-between items-center text-sm text-gray-500 mt-6">
              <span>Showing 1 to {websites.length} of {websites.length} results</span>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" disabled>
                  Previous
                </Button>
                <Button variant="outline" size="sm" disabled>
                  Next
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}