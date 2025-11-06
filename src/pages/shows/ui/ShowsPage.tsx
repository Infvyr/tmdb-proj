import { Container, Section } from '@radix-ui/themes';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Show } from '../../../entities/Show';
import SearchBar from '../../../features/search-bar/ui/SearchBar';
import { ShowsList } from '../../../features/shows/ui/ShowsList';
import { useSearchShowQuery } from '../../../shared/api/showsApi';

export default function ShowsPage() {
  const [searchResults, setSearchResults] = useState<Show[] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [hasNoResults, setHasNoResults] = useState(false);

  const trimmedQuery = useMemo(() => searchQuery.trim(), [searchQuery]);
  const shouldSkipSearch = !trimmedQuery || trimmedQuery.length < 2;

  const { data: queryResults = [] } = useSearchShowQuery(trimmedQuery, {
    skip: shouldSkipSearch,
  });

  useEffect(() => {
    if (trimmedQuery.length === 0) {
      setSearchResults(null);
      setHasNoResults(false);
    } else if (queryResults.length > 0) {
      setSearchResults(queryResults);
      setHasNoResults(false);
    } else {
      setHasNoResults(true);
    }
  }, [queryResults, trimmedQuery]);

  const resultsProp = useMemo(
    () => (hasNoResults ? [] : searchResults),
    [hasNoResults, searchResults]
  );

  const handleInputChange = useCallback(async (query: string) => {
    setSearchQuery(query);
    return [];
  }, []);

  const handleSearch = useCallback(() => {}, []);

  return (
    <Section size="2">
      <Container size="4">
        <SearchBar<Show>
          onSearch={handleSearch}
          onInputChange={handleInputChange}
          placeholder="Search shows by name..."
        />
        <ShowsList searchResults={resultsProp} />
      </Container>
    </Section>
  );
}
