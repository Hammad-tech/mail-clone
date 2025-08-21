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
    <div className="min-h-screen max-h-screen flex bg-gray-100 dark:bg-gray-800">
      <div className="flex-1 flex flex-col overflow-auto">
        <main className="w-full max-w-screen-2xl mx-auto py-20 px-10 xl:px-20">
          {/* Breadcrumb and Header */}
          <div className="flex flex-col mb-10 space-y-4 xl:space-y-0.5">
            <nav className="flex" aria-label="Breadcrumb">
              <ol className="flex items-center space-x-3">
                <li className="flex items-center text-xs">
                  <Link href="/dashboard" className="text-black dark:text-white font-medium text-opacity-75 hover:text-opacity-100">
                    Plan and Billing
                  </Link>
                </li>
                <li className="flex items-center text-xs">
                  <div className="text-black dark:text-white mr-3 text-opacity-50">
                    <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                  </div>
                  <span className="text-black dark:text-white font-medium">Choose your plan</span>
                </li>
                <li className="flex items-center text-xs">
                  <div className="text-black dark:text-white mr-3 text-opacity-25 dark:text-opacity-50">
                    <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                  </div>
                  <span className="text-black dark:text-white font-medium text-opacity-25 dark:text-opacity-50 cursor-not-allowed">Checkout</span>
                </li>
              </ol>
            </nav>
            
            <div className="flex flex-row justify-between items-center md:items-start">
              <div className="truncate flex flex-col space-y-2">
                <h1 className="mr-2 md:mr-8 font-sans font-semibold custom-header-title truncate text-4xl text-black dark:text-white">
                  Choose your plan
                </h1>
              </div>
            </div>
          </div>

          {/* Close button - positioned exactly like MailerLite */}
          <div className="fixed top-[2rem] right-[2rem]">
            <Link href="/dashboard">
              <button className="select-none rounded border inline-flex items-center justify-center whitespace-nowrap transition duration-100 ease-in-out font-medium bg-black bg-opacity-50 backdrop-blur-lg text-white border-transparent text-sm leading-5 p-2 rounded-full dark:hidden">
                <div className="h-5 w-5 flex items-center justify-center">
                  <svg width="14" height="14" className="fill-current" viewBox="0 0 20 20">
                    <path d="M1.61289944,0.209704612 L1.70710678,0.292893219 L10,8.585 L18.2928932,0.292893219 C18.6834175,-0.0976310729 19.3165825,-0.0976310729 19.7071068,0.292893219 C20.0675907,0.65337718 20.0953203,1.22060824 19.7902954,1.61289944 L19.7071068,1.70710678 L11.415,10 L19.7071068,18.2928932 C20.0976311,18.6834175 20.0976311,19.3165825 19.7071068,19.7071068 C19.3466228,20.0675907 18.7793918,20.0953203 18.3871006,19.7902954 L18.2928932,19.7071068 L10,11.415 L1.70710678,19.7071068 C1.31658249,20.0976311 0.683417511,20.0976311 0.292893219,19.7071068 C-0.0675907428,19.3466228 -0.0953202783,18.7793918 0.209704612,18.3871006 L0.292893219,18.2928932 L8.585,10 L0.292893219,1.70710678 C-0.0976310729,1.31658249 -0.0976310729,0.683417511 0.292893219,0.292893219 C0.65337718,-0.0675907428 1.22060824,-0.0953202783 1.61289944,0.209704612 Z" fillRule="nonzero"></path>
                  </svg>
                </div>
              </button>
            </Link>
          </div>
        
          {/* Price calculator - Gray background like original */}
          <div className="mb-12">
            <h2 className="text-xl font-semibold text-black dark:text-white mb-4">Calculate your price</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Select your subscribers size.</p>
            
            <div className="mb-8">
              <div className="flex items-baseline space-x-2 mb-6">
                <span className="text-5xl font-bold text-black dark:text-white">
                  {subscriberCount.toLocaleString()}
                </span>
                <span className="text-lg text-gray-600 dark:text-gray-400">Subscribers</span>
                <span className="text-sm text-gray-500 dark:text-gray-400 ml-4">
                  Right now you have 15524 subscribers
                </span>
              </div>
            
              {/* Slider - Half width on gray background like original */}
              <div className="relative mb-6 max-w-lg">
                <input
                  type="range"
                  min="1000"
                  max="1000000"
                  step="1000"
                  value={subscriberCount}
                  onChange={handleSliderChange}
                  className="w-full slider"
                  style={{
                    background: `linear-gradient(to right, #22c55e 0%, #22c55e ${((subscriberCount - 1000) / (1000000 - 1000)) * 100}%, #e5e7eb ${((subscriberCount - 1000) / (1000000 - 1000)) * 100}%, #e5e7eb 100%)`
                  }}
                />
              </div>

              {/* Monthly/Yearly toggle */}
              <div className="flex items-center space-x-4 mb-8">
                <span className={`text-black dark:text-white ${!isYearly ? 'font-semibold' : ''}`}>Pay monthly</span>
                <Switch
                  checked={isYearly}
                  onCheckedChange={setIsYearly}
                  className="data-[state=checked]:bg-green-600"
                />
                <span className={`text-black dark:text-white ${isYearly ? 'font-semibold' : ''}`}>
                  Pay yearly (save up to 30%)
                </span>
                <span className="text-xs bg-gray-100 dark:bg-gray-800 text-black dark:text-white px-2 py-1 rounded">USD EUR</span>
              </div>
            </div>
          </div>

          {/* Pricing cards - Larger cards like original */}
          <div className="flex flex-col md:flex-row mb-12 max-w-6xl mx-auto bg-white dark:bg-gray-900 rounded-lg overflow-visible border border-gray-200 dark:border-gray-700 min-h-[600px] mt-8">
            {/* Enterprise */}
            <div className="flex-1 p-6 relative border-r border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-black dark:text-white mb-4">Enterprise</h3>
              <div className="mb-6">
                <span className="text-3xl font-bold text-black dark:text-white">Let's chat</span>
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">
                For large organizations with more than 100,000 subscribers.
              </p>
              
              <Button variant="outline" className="w-full mb-8 border-gray-300 dark:border-gray-600 text-black dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800">
                Contact us
              </Button>

              {/* Features */}
              <div className="text-sm text-gray-700 dark:text-gray-300 space-y-3">
                <div>Onboarding consultation and training</div>
                <div><strong>Unlimited</strong> user seats</div>
                <div><strong>24/7</strong> Live chat & email support</div>
                <div><strong>All in Advanced, plus</strong></div>
                <div>Dedicated success manager</div>
                <div>Dedicated IP</div>
                <div>Deliverability consultation</div>
                <div>Account audit and performance improvements</div>
              </div>
            </div>

            {/* Advanced - Elevated with Best Value */}
            <div className="flex-1 bg-green-50 dark:bg-green-900/20 p-6 relative border-r border-gray-200 dark:border-gray-700 -mx-px border-l-2 border-r-2 border-green-200 dark:border-green-700 shadow-lg z-10">
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded text-sm font-medium whitespace-nowrap">
                🎯 Best value
              </div>
              <div className="flex items-center justify-between mb-4 mt-4">
                <h3 className="text-lg font-semibold text-black dark:text-white">Advanced</h3>
                <span className="bg-green-500 text-white px-2 py-1 rounded text-xs">Save 30%</span>
              </div>
            
              <div className="mb-2">
                <span className="text-lg text-gray-500 dark:text-gray-400 line-through">
                  ${Math.round(advancedPrice).toLocaleString()}
                </span>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-black dark:text-white">
                  ${Math.round(advancedPriceDisplay)}
                </span>
                <span className="text-lg text-gray-600 dark:text-gray-400">/month</span>
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">
                ${(advancedPriceDisplay * 12).toLocaleString()} billed yearly 
                (for up to {subscriberCount >= 20000 ? subscriberCount.toLocaleString() : '1,000,000'} subscribers)
              </p>
            
              <Button className="w-full bg-green-600 hover:bg-green-700 mb-8">
                Upgrade plan
              </Button>

              {/* Features */}
              <div className="text-sm text-gray-700 dark:text-gray-300 space-y-3">
                <div><strong>12,000,000</strong> monthly emails</div>
                <div><strong>Unlimited</strong> user seats</div>
                <div><strong>24/7</strong> Live chat & email support</div>
                <div><strong>All in Growing Business, plus</strong></div>
                <div>Smart sending</div>
                <div>Facebook integration</div>
                <div>Custom HTML editor</div>
                <div>Promotion pop-ups</div>
                <div>Enhanced automations</div>
                <div>Preference center</div>
                <div>AI writing assistant</div>
                <div>Partner discounts</div>
                <div>15% off Google workspace</div>
              </div>
            </div>

            {/* Growing Business */}
            <div className="flex-1 p-6 border-r border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-black dark:text-white">Growing Business</h3>
                <span className="bg-green-500 text-white px-2 py-1 rounded text-xs">Save 30%</span>
              </div>
            
              <div className="mb-2">
                <span className="text-lg text-gray-500 dark:text-gray-400 line-through">
                  ${Math.round(growingPrice)}
                </span>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-black dark:text-white">
                  ${Math.round(growingPriceDisplay)}
                </span>
                <span className="text-lg text-gray-600 dark:text-gray-400">/month</span>
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">
                ${(growingPriceDisplay * 12).toLocaleString()} billed yearly 
                (for up to {Math.min(subscriberCount, 50000).toLocaleString()} subscribers)
              </p>
            
              <Button variant="outline" className="w-full mb-8 border-gray-300 dark:border-gray-600 text-black dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800">
                Upgrade plan
              </Button>

              {/* Features */}
              <div className="text-sm text-gray-700 dark:text-gray-300 space-y-3">
                <div><strong>Unlimited</strong> monthly emails</div>
                <div><strong>3</strong> user seats</div>
                <div><strong>24/7</strong> Email support</div>
                <div><strong>All in Free, plus</strong></div>
                <div>Sell digital products</div>
                <div>Unlimited templates</div>
                <div>Dynamic emails</div>
                <div>Campaign auto-resend</div>
                <div>Multivariate testing</div>
                <div>Unlimited websites & blogs</div>
                <div>Unlimited landing pages</div>
                <div>Unsubscribe page builder</div>
              </div>
            </div>

            {/* Free */}
            <div className="flex-1 p-6">
              <h3 className="text-lg font-semibold text-black dark:text-white mb-4">Free</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-black dark:text-white">$0</span>
                <span className="text-lg text-gray-600 dark:text-gray-400">/month</span>
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">
                Maximum <strong>1,000</strong> subscribers
              </p>
              
              <Button disabled className="w-full mb-8 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-0">
                ✓ Current plan
              </Button>

              {/* Features */}
              <div className="text-sm text-gray-700 dark:text-gray-300 space-y-3">
                <div><strong>12,000</strong> monthly emails</div>
                <div><strong>1</strong> user seat</div>
                <div><strong>Community</strong> support</div>
                <div><strong>Core features</strong></div>
                <div>Drag & drop editor</div>
                <div>Email automation builder</div>
              </div>
            </div>
          </div>

          {/* Additional info */}
          <div className="mb-12">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              If you exceed your subscriber or monthly email limits, you'll be moved to the next plan tier. We'll tell you about this beforehand.
            </p>
            <button className="text-blue-600 dark:text-blue-400 text-sm hover:underline">More details here</button>
            <br />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">All prices may be subject to applicable taxes. learn more</p>
          </div>

          {/* Full pricing comparison link */}
          <div className="text-center">
            <button className="text-blue-600 dark:text-blue-400 hover:underline">
              Full pricing plan comparison →
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}