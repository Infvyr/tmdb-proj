import type { CustomError } from '../shared/types/apiTypes';

export const getErrorMessage = (err: CustomError): string => {
  if ('status' in err) {
    return `Status ${err.status}: ${JSON.stringify(err.data)}`;
  }
  return err.error || 'Unknown error';
};
