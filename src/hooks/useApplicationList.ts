import { useState, useCallback } from 'react';
import { Application } from '@/types/application';

const generateId = () => Math.random().toString(36).substring(2, 9);

const initialBlacklist: Application[] = [
  { id: generateId(), name: 'malware.exe', addedAt: new Date() },
];

export function useApplicationList() {
  const [blacklist, setBlacklist] = useState<Application[]>(initialBlacklist);

  const addApplication = useCallback((name: string) => {
    const newApp: Application = {
      id: generateId(),
      name,
      addedAt: new Date(),
    };
    setBlacklist(prev => [...prev, newApp]);
  }, []);

  const removeApplication = useCallback((id: string) => {
    setBlacklist(prev => prev.filter(app => app.id !== id));
  }, []);

  return {
    blacklist,
    addApplication,
    removeApplication,
  };
}
