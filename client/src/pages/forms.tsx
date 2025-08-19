import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Settings, BarChart3 } from 'lucide-react';

export default function Forms() {
  const tabs = [
    { label: 'Pop‑ups', count: 0 },
    { label: 'Embedded forms', count: 0 },
    { label: 'Promotions', count: 0 }
  ];
  const [active, setActive] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Forms</h1>
          <Button className="bg-brand text-white hover:bg-brand-dark">
            <Plus className="w-4 h-4 mr-2" />
            Create Form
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

        {/* Content */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-6 lg:space-y-0 lg:space-x-8">
              {/* Illustration */}
              <div className="flex-1 hidden lg:block">
                <div className="w-full h-48 bg-gradient-to-br from-brand/10 to-brand/20 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Settings className="w-16 h-16 text-brand mx-auto mb-4" />
                    <div className="text-sm text-gray-500">Form Preview</div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Create your first pop‑up
                </h2>
                <p className="text-gray-600 mb-6">
                  Get subscriber sign‑ups when they are most engaged! Design pop‑ups and schedule when they appear.
                </p>
                
                <ul className="space-y-3 text-gray-700 mb-8">
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-brand rounded-full mt-2 flex-shrink-0"></div>
                    <span>Choose from several pop‑up types, including floating bars and slideboxes</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-brand rounded-full mt-2 flex-shrink-0"></div>
                    <span>Determine pop‑up behaviour based on timing and scrolling</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-brand rounded-full mt-2 flex-shrink-0"></div>
                    <span>Use pre‑designed templates to get started quickly</span>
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

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                  <p className="text-sm text-gray-600">Total forms</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Plus className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                  <p className="text-sm text-gray-600">Signups this month</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">0%</p>
                  <p className="text-sm text-gray-600">Conversion rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}