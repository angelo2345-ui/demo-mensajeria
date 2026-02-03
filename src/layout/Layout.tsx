import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu, Bike } from 'lucide-react';

export const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  // Get current page title for mobile header
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/': return 'Dashboard';
      case '/shipments': return 'Envíos';
      case '/couriers': return 'Mensajeros';
      case '/clients': return 'Clientes';
      case '/reports': return 'Reportes';
      default: return 'Somos Mensajería';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:block">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      {/* Mobile Header */}
      <div className="lg:hidden bg-brand-900 text-white p-4 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-3">
           <div className="bg-white p-1.5 rounded-full">
              <Bike className="w-5 h-5 text-brand-600" />
           </div>
           <span className="font-bold text-lg">{getPageTitle()}</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-1 hover:bg-brand-800 rounded-lg transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <main className="flex-1 lg:ml-64 p-4 lg:p-8 transition-all">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
