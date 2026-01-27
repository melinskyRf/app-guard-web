export interface Application {
  id: string;
  name: string;
  path: string;
  addedAt: Date;
}

export type ListType = 'whitelist' | 'blacklist';
