import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, X } from "lucide-react";
import { Link } from "wouter";

export default function Upgrade() {
  const [subscriberCount, setSubscriberCount] = useState(20000);
  const [isYearly, setIsYearly] = useState(false);

  // Calculate pricing based on subscriber count
  const calculateGrowingBusinessPrice = (subscribers: number) => {
    if (subscribers <= 1000) return 0; // Free plan
    if (subscribers <= 50000) {
      // Scale from $10 to $202.30 for 1,000 to 50,000 subscribers
      const pricePerThousand = (202.30 - 10) / 49; // 49 thousand subscriber increments
      const additionalSubscribers = subscribers - 1000;
      return Math.min(10 + (additionalSubscribers / 1000) * pricePerThousand, 202.30);
    }
    return 202.30; // Max price for Growing Business
  };

  const calculateAdvancedPrice = (subscribers: number) => {
    if (subscribers <= 1000) return 126; // Base Advanced price
    if (subscribers <= 1000000) {
      // Scale from $126 to $2555 for 1,000 to 1,000,000 subscribers
      const pricePerThousand = (2555 - 126) / 999; // 999 thousand subscriber increments
      const additionalSubscribers = subscribers - 1000;
      return Math.min(126 + (additionalSubscribers / 1000) * pricePerThousand, 2555);
    }
    return 2555; // Max price for Advanced
  };

  const growingPrice = calculateGrowingBusinessPrice(subscriberCount);
  const advancedPrice = calculateAdvancedPrice(subscriberCount);

  // Apply yearly discount
  const growingPriceDisplay = isYearly ? growingPrice * 0.7 : growingPrice;
  const advancedPriceDisplay = isYearly ? advancedPrice * 0.7 : advancedPrice;

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    setSubscriberCount(value);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Close button */}
      <div className="fixed top-4 right-4 z-50">
        <Link href="/dashboard">
          <Button variant="ghost" size="sm" className="rounded-full p-2">
            <X className="w-5 h-5" />
          </Button>
        </Link>
      </div>

      {/* Breadcrumb */}
      <div className="px-8 py-6">
        <nav className="flex items-center space-x-2 text-sm text-gray-600">
          <Link href="/dashboard" className="hover:text-gray-900">Plan and Billing</Link>
          <span>›</span>
          <span className="text-gray-900 font-medium">Choose your plan</span>
        </nav>
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Choose your plan</h1>
        
        {/* Price calculator */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Calculate your price</h2>
          <p className="text-gray-600 mb-6">Select your subscribers size.</p>
          
          <div className="bg-white rounded-lg p-8 border border-gray-200">
            <div className="mb-8">
              <div className="flex items-baseline space-x-2 mb-4">
                <span className="text-5xl font-bold text-gray-900">
                  {subscriberCount.toLocaleString()}
                </span>
                <span className="text-lg text-gray-600">Subscribers</span>
                <span className="text-sm text-gray-500 ml-4">
                  Right now you have 15524 subscribers
                </span>
              </div>
              
              {/* Slider */}
              <div className="relative">
                <input
                  type="range"
                  min="1000"
                  max="1000000"
                  step="1000"
                  value={subscriberCount}
                  onChange={handleSliderChange}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, #10b981 0%, #10b981 ${((subscriberCount - 1000) / (1000000 - 1000)) * 100}%, #e5e7eb ${((subscriberCount - 1000) / (1000000 - 1000)) * 100}%, #e5e7eb 100%)`
                  }}
                />
              </div>
            </div>

            {/* Monthly/Yearly toggle */}
            <div className="flex items-center space-x-4 mb-8">
              <span className={`${!isYearly ? 'font-semibold' : ''}`}>Pay monthly</span>
              <Switch
                checked={isYearly}
                onCheckedChange={setIsYearly}
                className="data-[state=checked]:bg-green-600"
              />
              <span className={`${isYearly ? 'font-semibold' : ''}`}>
                Pay yearly (save up to 30%)
              </span>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded">USD EUR</span>
            </div>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {/* Enterprise */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Enterprise</h3>
            <p className="text-sm text-gray-600 mb-6">Let's chat</p>
            <p className="text-sm text-gray-500 mb-8">
              For large organizations with more than 100,000 subscribers.
            </p>
            <Button variant="outline" className="w-full mb-6">
              Contact us
            </Button>
          </div>

          {/* Advanced */}
          <div className="bg-green-50 rounded-lg border-2 border-green-200 p-6 relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-3 py-1 rounded-full text-xs">
              Best value
            </div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">Advanced</h3>
              <span className="bg-green-500 text-white px-2 py-1 rounded text-xs">Save 30%</span>
            </div>
            
            <div className="mb-2">
              <span className="text-lg text-gray-500 line-through">
                ${Math.round(advancedPrice).toLocaleString()}
              </span>
            </div>
            <div className="mb-4">
              <span className="text-4xl font-bold text-gray-900">
                ${Math.round(advancedPriceDisplay)}
              </span>
              <span className="text-lg text-gray-600">/month</span>
            </div>
            
            <p className="text-sm text-gray-600 mb-6">
              ${(advancedPriceDisplay * 12).toLocaleString()} billed yearly 
              (for up to {subscriberCount >= 20000 ? subscriberCount.toLocaleString() : '20,000'} subscribers)
            </p>
            
            <Button className="w-full bg-green-600 hover:bg-green-700 mb-6">
              Upgrade plan
            </Button>

            {/* Features */}
            <div className="text-sm text-gray-700 space-y-2">
              <div><strong>Unlimited</strong> monthly emails</div>
              <div><strong>Unlimited</strong> user seats</div>
              <div><strong>24/7</strong> Live chat & email support</div>
              <div><strong>All in Advanced, plus</strong></div>
              <div>Smart sending</div>
              <div>Facebook integration</div>
              <div>Custom HTML editor</div>
              <div>Promotion pop-ups</div>
            </div>
          </div>

          {/* Growing Business */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">Growing Business</h3>
              <span className="bg-green-500 text-white px-2 py-1 rounded text-xs">Save 30%</span>
            </div>
            
            <div className="mb-2">
              <span className="text-lg text-gray-500 line-through">
                ${Math.round(growingPrice)}
              </span>
            </div>
            <div className="mb-4">
              <span className="text-4xl font-bold text-gray-900">
                ${Math.round(growingPriceDisplay)}
              </span>
              <span className="text-lg text-gray-600">/month</span>
            </div>
            
            <p className="text-sm text-gray-600 mb-6">
              ${(growingPriceDisplay * 12).toLocaleString()} billed yearly 
              (for up to {Math.min(subscriberCount, 50000).toLocaleString()} subscribers)
            </p>
            
            <Button variant="outline" className="w-full mb-6">
              Upgrade plan
            </Button>

            {/* Features */}
            <div className="text-sm text-gray-700 space-y-2">
              <div><strong>Unlimited</strong> monthly emails</div>
              <div><strong>3</strong> user seats</div>
              <div><strong>24/7</strong> Email support</div>
              <div><strong>All in Free, plus</strong></div>
              <div>Sell digital products</div>
              <div>Unlimited templates</div>
              <div>Dynamic emails</div>
              <div>Campaign auto-resend</div>
            </div>
          </div>

          {/* Free */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Free</h3>
            <div className="mb-4">
              <span className="text-4xl font-bold text-gray-900">$0</span>
              <span className="text-lg text-gray-600">/month</span>
            </div>
            
            <p className="text-sm text-gray-600 mb-6">
              Maximum 1,000 subscribers
            </p>
            
            <Button disabled className="w-full mb-6 bg-green-100 text-green-700">
              ✓ Current plan
            </Button>

            {/* Features */}
            <div className="text-sm text-gray-700 space-y-2">
              <div><strong>12,000</strong> monthly emails</div>
              <div><strong>1</strong> user seat</div>
              <div><strong>Community</strong> support</div>
              <div><strong>Core features</strong></div>
              <div>Drag & drop editor</div>
              <div>Email automation builder</div>
              <div>Websites</div>
              <div>10 landing pages</div>
            </div>
          </div>
        </div>

        {/* Additional info */}
        <div className="mb-12">
          <p className="text-sm text-gray-600 mb-4">
            If you exceed your subscriber or monthly email limits, you'll be moved to the next plan tier. We'll tell you about this beforehand.
          </p>
          <button className="text-blue-600 text-sm hover:underline">More details here</button>
          <br />
          <p className="text-xs text-gray-500 mt-4">All prices may be subject to applicable taxes. learn more</p>
        </div>

        {/* Full pricing comparison link */}
        <div className="text-center">
          <button className="text-blue-600 hover:underline">
            Full pricing plan comparison →
          </button>
        </div>
      </div>
    </div>
  );
}