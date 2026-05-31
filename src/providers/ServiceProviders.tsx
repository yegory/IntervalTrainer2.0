import React, { createContext, useContext, useMemo, useRef, useEffect } from 'react';
import { SoundService } from '../services/SoundService';
import { NotificationService } from '../services/NotificationService';
import { BackgroundService } from '../services/BackgroundService';
import { SOUND_MAP } from '../constants/sounds';

interface Services {
  sound: SoundService;
  notifications: NotificationService;
  background: BackgroundService;
}

const ServiceContext = createContext<Services | null>(null);

export function useServices(): Services {
  const s = useContext(ServiceContext);
  if (!s) throw new Error('useServices must be used within ServiceProviders');
  return s;
}

export function ServiceProviders({ children }: { children: React.ReactNode }) {
  const services = useRef<Services | null>(null);

  if (!services.current) {
    const sound = new SoundService(SOUND_MAP);
    const notifications = new NotificationService();
    const background = new BackgroundService();
    services.current = { sound, notifications, background };
  }

  useEffect(() => {
    const bg = services.current!.background;
    bg.start();
    return () => bg.stop();
  }, []);

  return (
    <ServiceContext.Provider value={services.current}>
      {children}
    </ServiceContext.Provider>
  );
}
