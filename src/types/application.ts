export interface Application {
  id: string;
  name: string;
  addedAt: Date;
}

export type ListType = 'whitelist' | 'blacklist';
