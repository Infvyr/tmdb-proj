import type { Show } from '../../../entities/Show';
import { SortBy, type SortByFilter } from '../../sort-panel/enums/SortByEnum';

export const sortShows = (shows: Show[], sortFilter: SortByFilter): Show[] => {
  return [...shows].sort((a, b) => {
    switch (sortFilter) {
      case SortBy.StatusRunning: {
        const aIsRunning = a.status === 'Running';
        const bIsRunning = b.status === 'Running';
        if (aIsRunning !== bIsRunning) {
          return aIsRunning ? -1 : 1;
        }
        break;
      }
      case SortBy.StatusEnded: {
        const aIsEnded = a.status === 'Ended';
        const bIsEnded = b.status === 'Ended';
        if (aIsEnded !== bIsEnded) {
          return aIsEnded ? -1 : 1;
        }
        break;
      }
      case SortBy.StatusDevelopment: {
        const aIsDevelopment = a.status === 'In Development';
        const bIsDevelopment = b.status === 'In Development';
        if (aIsDevelopment !== bIsDevelopment) {
          return aIsDevelopment ? -1 : 1;
        }
        break;
      }
      case SortBy.NameAsc:
        return a.name.localeCompare(b.name);
      case SortBy.NameDesc:
        return b.name.localeCompare(a.name);
      default:
        break;
    }

    // Default secondary sort by premiere date (newer first)
    const aTime = a.premiered ? new Date(a.premiered).getTime() : 0;
    const bTime = b.premiered ? new Date(b.premiered).getTime() : 0;
    return bTime - aTime;
  });
};
