import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Show } from '../../entities/Show';
import { useSearchShowQuery } from '../api/showsApi';

export const useShowSearch = () => {
  const [searchResults, setSearchResults] = useState<Show[] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [hasNoResults, setHasNoResults] = useState(false);

  const trimmedQuery = useMemo(() => searchQuery.trim(), [searchQuery]);
  const shouldSkipSearch = !trimmedQuery || trimmedQuery.length < 2;

  const { data: queryResults = [] } = useSearchShowQuery(trimmedQuery, {
    skip: shouldSkipSearch,
  });

  useEffect(() => {
    const hasQuery = trimmedQuery.length > 0;
    const hasResults = queryResults.length > 0;

    setSearchResults(hasQuery && hasResults ? queryResults : null);
    setHasNoResults(hasQuery && !hasResults);
  }, [queryResults, trimmedQuery]);

  const resultsProp = useMemo(
    () => (hasNoResults ? [] : searchResults),
    [hasNoResults, searchResults]
  );

  const handleInputChange = useCallback(async (query: string) => {
    setSearchQuery(query);
    return [];
  }, []);

  const handleSearch = useCallback((results: Show[]) => {
    if (results.length === 0) {
      setSearchResults(null);
      setHasNoResults(false);
    }
  }, []);

  return {
    handleInputChange,
    handleSearch,
    resultsProp,
  };
};
