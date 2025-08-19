import { Button } from "@/components/ui/button";
import { Download, Sun, ChevronDown } from "lucide-react";

export function Header({ title = "Dashboard" }: { title?: string }) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center">
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
      </div>
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon" className="p-2 text-gray-400 hover:text-gray-500">
          <Download className="w-6 h-6" />
        </Button>
        <Button variant="ghost" size="icon" className="p-2 text-gray-400 hover:text-gray-500">
          <Sun className="w-6 h-6" />
        </Button>
        <div className="relative">
          <Button variant="ghost" className="flex items-center space-x-3 p-2 text-gray-700 hover:bg-gray-100">
            <div className="w-8 h-8 bg-brand text-white rounded-full flex items-center justify-center font-medium text-sm">
              GD
            </div>
            <span className="hidden md:block">Great Daily Blog</span>
            <ChevronDown className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
