import { Container, Grid, Section } from '@radix-ui/themes';
import type { Show } from '../../../entities/Show';
import SearchBar from '../../../features/search-bar/ui/SearchBar';
import { ShowsList } from '../../../features/shows/ui/ShowsList';
import SortPanel from '../../../features/sort-panel/ui/SortPanel';
import { useShowSearch } from '../../../shared/hooks/useShowSearch';
import { SortByFilterProvider } from '../../../shared/providers/SortByFilterProvider';

function ShowsPageContent() {
  const { handleInputChange, handleSearch, resultsProp } = useShowSearch();

  return (
    <Section size="2">
      <Container size="4">
        <Grid columns="2" mb="6" gap="4">
          <SearchBar<Show>
            onSearch={handleSearch}
            onInputChange={handleInputChange}
            placeholder="Search shows by name..."
          />
          {resultsProp && resultsProp.length > 0 && <SortPanel />}
        </Grid>
        <ShowsList searchResults={resultsProp} />
      </Container>
    </Section>
  );
}

export default function ShowsPage() {
  return (
    <SortByFilterProvider>
      <ShowsPageContent />
    </SortByFilterProvider>
  );
}
