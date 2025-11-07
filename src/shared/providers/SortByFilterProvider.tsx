import { createContext, useContext, useState, type ReactNode } from 'react';
import type { SortByFilter } from '../../features/sort-panel/enums/SortByEnum';
import { SortBy } from '../../features/sort-panel/enums/SortByEnum';

export interface SortByFilterContextType {
  sortFilter: SortByFilter;
  setSortFilter: (filter: SortByFilter) => void;
}

export const SortByFilterContext = createContext<SortByFilterContextType | undefined>(undefined);

export const SortByFilterProvider = ({ children }: { children: ReactNode }) => {
  const [sortFilter, setSortFilter] = useState<SortByFilter>(SortBy.StatusRunning);

  return (
    <SortByFilterContext.Provider value={{ sortFilter, setSortFilter }}>
      {children}
    </SortByFilterContext.Provider>
  );
};

export const useSortByFilter = (): SortByFilterContextType => {
  const context = useContext(SortByFilterContext);
  if (!context) {
    throw new Error('useSortByFilter must be used within SortByFilterProvider');
  }
  return context;
};
