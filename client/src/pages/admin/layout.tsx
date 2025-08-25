import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';

export function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <Sidebar />
        <div className="flex-1 overflow-auto">
          <Header title="Admin" showTitle={false} />
          <main className="p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
