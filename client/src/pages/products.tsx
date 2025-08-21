import { ArrowRight, Download, DollarSign, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";

interface ProductType {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  backgroundColor: string;
  price?: string;
  comingSoon?: boolean;
  buttonText?: string;
}

export function Products() {
  const productTypes: ProductType[] = [
    {
      id: 'digital',
      name: 'Digital product',
      description: 'Monetize your knowledge and creativity by selling downloadable products like e-books, templates, or other digital resources.',
      icon: <Download className="h-8 w-8 text-green-600" />,
      backgroundColor: 'bg-green-50',
      price: '$50',
      buttonText: 'Get started'
    },
    {
      id: 'subscription',
      name: 'Subscription',
      description: 'Earn consistent revenue by offering paid newsletters or other services.',
      icon: <DollarSign className="h-8 w-8 text-green-600" />,
      backgroundColor: 'bg-green-50',
      price: '$100',
      buttonText: 'Get started'
    },
    {
      id: 'donation',
      name: 'Donation',
      description: 'Receive support from your audience through donations or tips, empowering you to keep creating and making an impact.',
      icon: <div className="h-8 w-8 bg-green-600 rounded flex items-center justify-center text-white font-bold">$</div>,
      backgroundColor: 'bg-green-50',
      price: '$200',
      comingSoon: true
    },
    {
      id: 'appointment',
      name: 'Appointment',
      description: 'Bookable one-on-one or group services tied to a specific date and time.',
      icon: <Calendar className="h-8 w-8 text-green-600" />,
      backgroundColor: 'bg-green-50',
      comingSoon: true
    }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-col flex-1 min-h-0">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6">
            <div className="max-w-7xl mx-auto">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Products</h1>
              </div>

      {/* Product Type Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {productTypes.map((product) => (
          <div key={product.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className={`w-16 h-16 ${product.backgroundColor} rounded-lg flex items-center justify-center mb-4`}>
              {product.icon}
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">{product.description}</p>
            
            {product.comingSoon ? (
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Coming soon</span>
                <ArrowRight className="h-4 w-4 text-gray-400" />
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <Button variant="link" className="p-0 h-auto text-green-600 hover:text-green-700">
                  {product.buttonText}
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Memberships Section */}
      <div className="bg-white border border-gray-200 rounded-lg p-8 max-w-md">
        <div className="relative mb-6">
          {/* Price Tags */}
          <div className="flex items-end gap-2 mb-4">
            <div className="bg-gray-800 text-white px-3 py-1 rounded text-sm font-medium">$50</div>
            <div className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm font-medium">$30</div>
            <div className="bg-green-200 text-green-800 px-3 py-1 rounded text-sm font-medium">$10</div>
          </div>
          
          {/* Mock membership card */}
          <div className="w-24 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded border-2 border-green-300 flex items-center justify-center">
            <Users className="h-6 w-6 text-green-600" />
          </div>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2">Memberships</h3>
        <p className="text-sm text-gray-600 mb-6 leading-relaxed">
          Build free or paid membership tiers, providing exclusive content via blogs, newsletters, and other perks.
        </p>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">Coming soon</span>
          <ArrowRight className="h-4 w-4 text-gray-400" />
        </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}