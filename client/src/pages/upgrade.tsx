import { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function Upgrade() {
  const [selectedPlan, setSelectedPlan] = useState<'growing' | 'advanced' | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Choose your plan</h1>
              <p className="text-sm text-gray-500">Upgrade to unlock more features for your growing business</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto py-20 px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Pricing Plans</h2>
          <p className="text-lg text-gray-600">Choose the perfect plan for your email marketing needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Free Plan */}
          <Card className="p-6 relative">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Free</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-gray-900">$0</span>
                <span className="text-gray-600">/month</span>
              </div>
              <p className="text-sm text-gray-600 mb-6">Perfect for getting started</p>
            </div>

            <ul className="space-y-3 mb-8">
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">Up to 1,000 subscribers</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">12,000 monthly emails</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">Email support</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">Basic templates</span>
              </li>
            </ul>

            <Button disabled className="w-full">
              Current Plan
            </Button>
          </Card>

          {/* Growing Business Plan */}
          <Card className={`p-6 relative ${selectedPlan === 'growing' ? 'ring-2 ring-green-500' : ''}`}>
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-green-500 text-white px-4 py-1 rounded-full text-xs font-medium">
                Most Popular
              </span>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Growing Business</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-gray-900">$10</span>
                <span className="text-gray-600">/month</span>
              </div>
              <p className="text-sm text-gray-600 mb-6">For growing businesses</p>
            </div>

            <ul className="space-y-3 mb-8">
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">Up to 2,500 subscribers</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">Unlimited monthly emails</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">24/7 email & chat support</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">Advanced templates</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">A/B testing</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">Landing pages</span>
              </li>
            </ul>

            <Button 
              className="w-full bg-green-600 hover:bg-green-700"
              onClick={() => setSelectedPlan('growing')}
            >
              Upgrade to Growing Business
            </Button>
          </Card>

          {/* Advanced Plan */}
          <Card className={`p-6 relative ${selectedPlan === 'advanced' ? 'ring-2 ring-green-500' : ''}`}>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Advanced</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-gray-900">$20</span>
                <span className="text-gray-600">/month</span>
              </div>
              <p className="text-sm text-gray-600 mb-6">For advanced marketers</p>
            </div>

            <ul className="space-y-3 mb-8">
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">Up to 5,000 subscribers</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">Unlimited monthly emails</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">Priority support</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">Custom HTML editor</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">Facebook integration</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">Auto resend campaigns</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5" />
                <span className="text-sm text-gray-700">Unlimited landing pages</span>
              </li>
            </ul>

            <Button 
              className="w-full"
              variant="outline"
              onClick={() => setSelectedPlan('advanced')}
            >
              Upgrade to Advanced
            </Button>
          </Card>
        </div>

        {selectedPlan && (
          <div className="mt-12 max-w-2xl mx-auto">
            <Card className="p-8 text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Ready to upgrade to {selectedPlan === 'growing' ? 'Growing Business' : 'Advanced'}?
              </h3>
              <p className="text-gray-600 mb-6">
                You'll be charged immediately and your new features will be available right away.
              </p>
              <div className="flex space-x-4 justify-center">
                <Button onClick={() => setSelectedPlan(null)} variant="outline">
                  Cancel
                </Button>
                <Button className="bg-green-600 hover:bg-green-700">
                  Confirm Upgrade
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Contact Sales */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">Need more than 5,000 subscribers?</p>
          <Button id="contact-sale-button" variant="outline" className="text-green-600 border-green-600 hover:bg-green-50">
            Contact Sales
          </Button>
        </div>
      </div>
    </div>
  );
}