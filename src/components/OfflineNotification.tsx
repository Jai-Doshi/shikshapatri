import React, { useState, useEffect } from 'react';
import { WifiOff } from 'lucide-react';

const OfflineNotification: React.FC = () => {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div className="fixed bottom-16 md:bottom-4 left-0 right-0 mx-auto w-max z-50">
      <div className="bg-orange-800 text-white px-4 py-2 rounded-full shadow-lg flex items-center">
        <WifiOff className="h-4 w-4 mr-2" />
        <span>You are offline. Some features may be limited.</span>
      </div>
    </div>
  );
};

export default OfflineNotification;