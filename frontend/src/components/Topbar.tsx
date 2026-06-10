import { useState } from 'react';
import { Bell, Search, Info } from 'lucide-react';

const Topbar = () => {
  const [hasNotification, setHasNotification] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
    if (hasNotification) setHasNotification(false);
  };

  return (
    <header className="h-16 bg-surface border-b border-border px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center flex-1 max-w-xl">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
          <input 
            type="text" 
            placeholder="Search assets, agents, or policies..."
            className="w-full bg-background border border-border rounded-md pl-10 pr-4 py-1.5 text-sm focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <button className="text-muted hover:text-white transition-colors">
          <Info size={20} />
        </button>
        <div className="relative">
          <button 
            className="text-muted hover:text-white transition-colors relative flex items-center justify-center"
            onClick={toggleNotifications}
          >
            <Bell size={20} />
            {hasNotification && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-danger rounded-full"></span>
            )}
          </button>
          
          {showNotifications && (
            <div className="absolute top-full right-0 mt-4 w-72 bg-surface border border-border rounded-md shadow-lg overflow-hidden z-50">
              <div className="p-3 border-b border-border bg-white/5">
                <h3 className="font-semibold text-sm">Notifications</h3>
              </div>
              <div className="p-4 text-sm text-muted">
                <p>Welcome to NexusAI! Your control plane is ready.</p>
                <span className="text-xs mt-2 block opacity-50">Just now</span>
              </div>
            </div>
          )}
        </div>
        <div className="h-8 w-px bg-border"></div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Enterprise Org</span>
          <div className="w-2 h-2 rounded-full bg-accent"></div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
