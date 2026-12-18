import { useEffect, useState } from 'react';

export interface OnlineStatus {
  isOnline: boolean;
  lastCheckedAt: Date;
  checkConnection: () => void;
}

export function useOnlineStatus(): OnlineStatus {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine,
  );
  const [lastCheckedAt, setLastCheckedAt] = useState<Date>(() => new Date());

  useEffect(() => {
    function handleOnline() {
      setIsOnline(true);
      setLastCheckedAt(new Date());
    }

    function handleOffline() {
      setIsOnline(false);
      setLastCheckedAt(new Date());
    }

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  function checkConnection(): void {
    setIsOnline(typeof navigator === 'undefined' ? true : navigator.onLine);
    setLastCheckedAt(new Date());
  }

  return { isOnline, lastCheckedAt, checkConnection };
}
