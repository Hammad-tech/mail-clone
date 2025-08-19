import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Zap, BarChart3, Clock, Users } from 'lucide-react';

export default function Automation() {
  const features = [
    'Automate welcome emails, anniversaries, birthdays and more',
    'Use link triggers to activate email workflows',
    'Tag subscribers to create new groups and segments',
    'Guide customers through every step of their journey',
    'Sell more products with abandoned cart emails'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Automations</h1>
          <Button className="bg-brand text-white hover:bg-brand-dark">
            <Plus className="w-4 h-4 mr-2" />
            Create Automation
          </Button>
        </div>

        {/* Main content */}
        <Card className="border-0 shadow-sm mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-6 lg:space-y-0 lg:space-x-8">
              {/* Hero image */}
              <div className="flex-1 hidden lg:block">
                <div 
                  className="w-full h-64 bg-cover bg-center rounded-lg"
                  style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1526040652367-7f0fc3f03b27?auto=format&fit=crop&w=800&q=60)' }}
                ></div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Create your first automation
                </h2>
                <p className="text-gray-600 mb-6">
                  Set it up once, and let it do all the work! Build engagement with workflows that automatically send emails based on subscribers' actions.
                </p>
                
                <ul className="space-y-3 text-gray-700 mb-8">
                  {features.map((item) => (
                    <li key={item} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-brand rounded-full mt-2 flex-shrink-0"></div>
                      <span>{item}</span>
                    </li>
                  ))}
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
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Zap className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                  <p className="text-sm text-gray-600">Active automations</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                  <p className="text-sm text-gray-600">Subscribers in queue</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                  <p className="text-sm text-gray-600">Completed this month</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-orange-100 rounded-lg">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                  <p className="text-sm text-gray-600">Emails sent</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Automation templates */}
        <div className="mt-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Popular automation templates</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Zap className="w-5 h-5 text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900">Welcome Series</h4>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Send a series of welcome emails to new subscribers to introduce your brand.
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Use Template
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Users className="w-5 h-5 text-green-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900">Birthday Campaign</h4>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Automatically send birthday wishes and special offers to subscribers.
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Use Template
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Clock className="w-5 h-5 text-purple-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900">Abandoned Cart</h4>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Recover lost sales by following up with customers who left items in their cart.
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Use Template
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}