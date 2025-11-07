export const SortBy = {
  StatusRunning: 'Running',
  StatusEnded: 'Ended',
  StatusDevelopment: 'In Development',
  NameAsc: 'Name ASC',
  NameDesc: 'Name DESC',
} as const;

export type SortByFilter = (typeof SortBy)[keyof typeof SortBy];
