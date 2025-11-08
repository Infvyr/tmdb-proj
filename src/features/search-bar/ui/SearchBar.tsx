import { Box, IconButton, TextField } from '@radix-ui/themes';
import { Loader2, Search, XIcon } from 'lucide-react';
import React, { memo, useEffect, useRef, useState, useTransition } from 'react';
import { useDebounce } from '../../../shared/hooks/useDebounce';
import '../../../styles/animations.css';

interface SearchBarProps<T> {
  onSearch: (results: T[]) => void;
  onInputChange: (value: string) => Promise<T[]> | T[];
  placeholder?: string;
  minChars?: number;
  debounceMs?: number;
}

function SearchBar<T>({
  onSearch,
  onInputChange,
  placeholder = 'Search...',
  minChars = 2,
  debounceMs = 500,
}: SearchBarProps<T>) {
  const [query, setQuery] = useState('');
  const [isPending, startTransition] = useTransition();
  const onInputChangeRef = useRef(onInputChange);
  const onSearchRef = useRef(onSearch);

  // Update refs when callbacks change
  useEffect(() => {
    onInputChangeRef.current = onInputChange;
    onSearchRef.current = onSearch;
  }, [onInputChange, onSearch]);

  const debouncedQuery = useDebounce(query, debounceMs);

  useEffect(() => {
    const trimmedQuery = debouncedQuery.trim();

    if (trimmedQuery.length >= minChars) {
      startTransition(async () => {
        const results = await Promise.resolve(onInputChangeRef.current(trimmedQuery));
        onSearchRef.current(results || []);
      });
    }
  }, [debouncedQuery, minChars]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value);

  const handleClearInput = () => setQuery('');

  return (
    <Box>
      <TextField.Root
        placeholder={placeholder}
        value={query}
        onChange={handleChange}
        size="3"
        name="query"
      >
        <TextField.Slot>
          <Search size={16} />
        </TextField.Slot>
        {isPending && query.trim().length > 0 && (
          <TextField.Slot side="right">
            <Loader2 size={16} className="spin-icon" />
          </TextField.Slot>
        )}
        {query.trim().length > 0 && (
          <TextField.Slot side="right">
            <IconButton variant="ghost" onClick={handleClearInput}>
              <XIcon size={16} />
            </IconButton>
          </TextField.Slot>
        )}
      </TextField.Root>
    </Box>
  );
}

export default memo(SearchBar) as typeof SearchBar;
