import { useState, useCallback } from 'react';
import { Application, ListType } from '@/types/application';

const generateId = () => Math.random().toString(36).substring(2, 9);

const initialWhitelist: Application[] = [
  { id: generateId(), name: 'chrome.exe', path: 'C:\\Program Files\\Google\\Chrome\\chrome.exe', addedAt: new Date() },
  { id: generateId(), name: 'notepad.exe', path: 'C:\\Windows\\System32\\notepad.exe', addedAt: new Date() },
];

const initialBlacklist: Application[] = [
  { id: generateId(), name: 'malware.exe', path: 'C:\\Temp\\malware.exe', addedAt: new Date() },
];

export function useApplicationList() {
  const [whitelist, setWhitelist] = useState<Application[]>(initialWhitelist);
  const [blacklist, setBlacklist] = useState<Application[]>(initialBlacklist);

  const addApplication = useCallback((listType: ListType, name: string, path: string) => {
    const newApp: Application = {
      id: generateId(),
      name,
      path,
      addedAt: new Date(),
    };

    if (listType === 'whitelist') {
      setWhitelist(prev => [...prev, newApp]);
    } else {
      setBlacklist(prev => [...prev, newApp]);
    }
  }, []);

  const removeApplication = useCallback((listType: ListType, id: string) => {
    if (listType === 'whitelist') {
      setWhitelist(prev => prev.filter(app => app.id !== id));
    } else {
      setBlacklist(prev => prev.filter(app => app.id !== id));
    }
  }, []);

  const moveApplication = useCallback((fromList: ListType, id: string) => {
    const sourceList = fromList === 'whitelist' ? whitelist : blacklist;
    const app = sourceList.find(a => a.id === id);
    
    if (app) {
      removeApplication(fromList, id);
      const targetList = fromList === 'whitelist' ? 'blacklist' : 'whitelist';
      addApplication(targetList, app.name, app.path);
    }
  }, [whitelist, blacklist, removeApplication, addApplication]);

  return {
    whitelist,
    blacklist,
    addApplication,
    removeApplication,
    moveApplication,
  };
}
