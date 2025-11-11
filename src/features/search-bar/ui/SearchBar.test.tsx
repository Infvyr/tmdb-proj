import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Show } from '../../../entities/Show';
import SearchBar from './SearchBar';

// Mock the useDebounce hook
vi.mock('../../../shared/hooks/useDebounce', () => ({
  useDebounce: (value: string, _delay: number) => value,
}));

// Mock Radix UI components
vi.mock('@radix-ui/themes', () => ({
  Box: ({ children }: any) => <div data-testid="box">{children}</div>,
  IconButton: ({ children, onClick, variant }: any) => (
    <button onClick={onClick} data-variant={variant} data-testid="clear-button">
      {children}
    </button>
  ),
  TextField: {
    Root: ({ children, placeholder, value, onChange, size, name }: any) => (
      <div data-testid="textfield-root">
        <input
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          data-size={size}
          data-name={name}
          data-testid="search-input"
        />
        {children}
      </div>
    ),
    Slot: ({ children, side }: any) => (
      <span data-testid={`slot-${side || 'default'}`} data-side={side}>
        {children}
      </span>
    ),
  },
}));

// Mock Lucide icons
vi.mock('lucide-react', () => ({
  Search: ({ size }: any) => (
    <span data-testid="search-icon" data-size={size}>
      Search
    </span>
  ),
  Loader2: ({ size }: any) => (
    <span data-testid="loader-icon" data-size={size}>
      Loader
    </span>
  ),
  XIcon: ({ size }: any) => (
    <span data-testid="x-icon" data-size={size}>
      X
    </span>
  ),
}));

// Mock CSS
vi.mock('../../../styles/animations.css', () => ({}));

describe('SearchBar<Show> Component', () => {
  let onSearch: (results: Show[]) => void;
  let onInputChange: (value: string) => Promise<Show[]> | Show[];

  const mockShows: Show[] = [
    {
      id: 1,
      name: 'Breaking Bad',
      genres: ['drama', 'crime'],
      status: 'Ended',
      rating: { average: 9.5 },
    },
    {
      id: 2,
      name: 'Better Call Saul',
      genres: ['drama', 'crime'],
      status: 'Ended',
      rating: { average: 9.3 },
    },
  ];

  beforeEach(() => {
    onSearch = vi.fn() as unknown as (results: Show[]) => void;
    onInputChange = vi.fn().mockResolvedValue([]) as unknown as (
      value: string
    ) => Promise<Show[]> | Show[];
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render search input with placeholder', () => {
      render(
        <SearchBar<Show>
          onSearch={onSearch}
          onInputChange={onInputChange}
          placeholder="Search shows by name..."
        />
      );

      const input = screen.getByPlaceholderText('Search shows by name...');
      expect(input).toBeInTheDocument();
    });

    it('should render search icon', () => {
      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} />);

      expect(screen.getByTestId('search-icon')).toBeInTheDocument();
    });

    it('should render with default placeholder when not provided', () => {
      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} />);

      const input = screen.getByPlaceholderText('Search...');
      expect(input).toBeInTheDocument();
    });
  });

  describe('User Input', () => {
    it('should update input value on user typing', async () => {
      const user = userEvent.setup();
      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} />);

      const input = screen.getByTestId('search-input') as HTMLInputElement;
      await user.type(input, 'Breaking Bad');

      expect(input.value).toBe('Breaking Bad');
    });

    it('should call onInputChange when query meets minChars threshold', async () => {
      const user = userEvent.setup();
      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} minChars={2} />);

      const input = screen.getByTestId('search-input');
      await user.type(input, 'Breaking Bad');

      await waitFor(() => {
        expect(onInputChange).toHaveBeenCalledWith('Breaking Bad');
      });
    });

    it('should not call onInputChange when query is below minChars', async () => {
      const user = userEvent.setup();
      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} minChars={3} />);

      const input = screen.getByTestId('search-input');
      await user.type(input, 'ab');

      await waitFor(() => {
        expect(onInputChange).not.toHaveBeenCalled();
      });
    });

    it('should trim whitespace before processing query', async () => {
      const user = userEvent.setup();
      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} minChars={2} />);

      const input = screen.getByTestId('search-input');
      await user.type(input, '  Breaking Bad  ');

      await waitFor(() => {
        expect(onInputChange).toHaveBeenCalledWith('Breaking Bad');
      });
    });
  });

  describe('Clear Button', () => {
    it('should show clear button when input has text', async () => {
      const user = userEvent.setup();
      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} />);

      const input = screen.getByTestId('search-input');
      await user.type(input, 'Breaking');

      expect(screen.getByTestId('x-icon')).toBeInTheDocument();
      expect(screen.getByTestId('clear-button')).toBeInTheDocument();
    });

    it('should not show clear button when input is empty', () => {
      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} />);

      expect(screen.queryByTestId('x-icon')).not.toBeInTheDocument();
      expect(screen.queryByTestId('clear-button')).not.toBeInTheDocument();
    });

    it('should clear input when clear button is clicked', async () => {
      const user = userEvent.setup();
      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} />);

      const input = screen.getByTestId('search-input') as HTMLInputElement;
      await user.type(input, 'Breaking Bad');
      expect(input.value).toBe('Breaking Bad');

      const clearButton = screen.getByTestId('clear-button');
      await user.click(clearButton);

      expect(input.value).toBe('');
      expect(screen.queryByTestId('x-icon')).not.toBeInTheDocument();
    });

    it('should not show clear button after clearing input', async () => {
      const user = userEvent.setup();
      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} />);

      const input = screen.getByTestId('search-input');
      await user.type(input, 'test');
      await user.clear(input);

      expect(screen.queryByTestId('clear-button')).not.toBeInTheDocument();
    });
  });

  describe('Loading State', () => {
    it('should show loader while search is pending', async () => {
      const user = userEvent.setup();
      (onInputChange as any).mockImplementation(
        () =>
          new Promise((resolve) => {
            setTimeout(() => resolve(mockShows), 200);
          })
      );

      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} minChars={2} />);

      const input = screen.getByTestId('search-input');
      await user.type(input, 'Breaking');

      expect(screen.getByTestId('loader-icon')).toBeInTheDocument();
    });

    it('should hide loader when search completes', async () => {
      const user = userEvent.setup();
      (onInputChange as any).mockResolvedValue(mockShows);

      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} minChars={2} />);

      const input = screen.getByTestId('search-input');
      await user.type(input, 'Breaking');

      await waitFor(() => {
        expect(screen.queryByTestId('loader-icon')).not.toBeInTheDocument();
      });
    });

    it('should not show loader when input is empty', async () => {
      const user = userEvent.setup();
      (onInputChange as any).mockImplementation(
        () =>
          new Promise((resolve) => {
            setTimeout(() => resolve(mockShows), 200);
          })
      );

      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} minChars={2} />);

      const input = screen.getByTestId('search-input') as HTMLInputElement;
      await user.type(input, 'Breaking');
      await user.clear(input);

      expect(screen.queryByTestId('loader-icon')).not.toBeInTheDocument();
    });
  });

  describe('Search Results', () => {
    it('should call onSearch with results from onInputChange', async () => {
      const user = userEvent.setup();
      (onInputChange as any).mockResolvedValue(mockShows);

      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} minChars={2} />);

      const input = screen.getByTestId('search-input');
      await user.type(input, 'Breaking');

      await waitFor(() => {
        expect(onSearch).toHaveBeenCalledWith(mockShows);
      });
    });

    it('should handle empty results from onInputChange', async () => {
      const user = userEvent.setup();
      (onInputChange as any).mockResolvedValue([]);

      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} minChars={2} />);

      const input = screen.getByTestId('search-input');
      await user.type(input, 'nonexistent');

      await waitFor(() => {
        expect(onSearch).toHaveBeenCalledWith([]);
      });
    });

    it('should handle null results from onInputChange', async () => {
      const user = userEvent.setup();
      (onInputChange as any).mockResolvedValue(null);

      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} minChars={2} />);

      const input = screen.getByTestId('search-input');
      await user.type(input, 'test');

      await waitFor(() => {
        expect(onSearch).toHaveBeenCalledWith([]);
      });
    });

    it('should handle async onInputChange', async () => {
      const user = userEvent.setup();
      (onInputChange as any).mockImplementation(
        () =>
          new Promise((resolve) => {
            setTimeout(() => resolve(mockShows), 100);
          })
      );

      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} minChars={2} />);

      const input = screen.getByTestId('search-input');
      await user.type(input, 'Breaking');

      await waitFor(() => {
        expect(onSearch).toHaveBeenCalledWith(mockShows);
      });
    });

    it('should handle sync onInputChange', async () => {
      const user = userEvent.setup();
      (onInputChange as any).mockReturnValue(mockShows);

      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} minChars={2} />);

      const input = screen.getByTestId('search-input');
      await user.type(input, 'Breaking');

      await waitFor(() => {
        expect(onSearch).toHaveBeenCalledWith(mockShows);
      });
    });
  });

  describe('Props Configuration', () => {
    it('should use custom minChars value', async () => {
      const user = userEvent.setup();
      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} minChars={5} />);

      const input = screen.getByTestId('search-input');
      await user.type(input, 'test');

      await waitFor(() => {
        expect(onInputChange).not.toHaveBeenCalled();
      });

      await user.type(input, '123');

      await waitFor(() => {
        expect(onInputChange).toHaveBeenCalledWith('test123');
      });
    });

    it('should use custom debounceMs value', async () => {
      const user = userEvent.setup();
      render(
        <SearchBar<Show>
          onSearch={onSearch}
          onInputChange={onInputChange}
          minChars={2}
          debounceMs={300}
        />
      );

      const input = screen.getByTestId('search-input');
      await user.type(input, 'Breaking');

      await waitFor(() => {
        expect(onInputChange).toHaveBeenCalledWith('Breaking');
      });
    });
  });

  describe('Callback Updates', () => {
    it('should update callbacks when props change', async () => {
      const user = userEvent.setup();
      const firstOnSearch = vi.fn();
      const firstOnInputChange = vi.fn().mockResolvedValue([]);

      const { rerender } = render(
        <SearchBar<Show> onSearch={firstOnSearch} onInputChange={firstOnInputChange} minChars={2} />
      );

      const secondOnSearch = vi.fn();
      const secondOnInputChange = vi.fn().mockResolvedValue(mockShows);

      rerender(
        <SearchBar<Show>
          onSearch={secondOnSearch}
          onInputChange={secondOnInputChange}
          minChars={2}
        />
      );

      const input = screen.getByTestId('search-input');
      await user.type(input, 'Breaking');

      await waitFor(() => {
        expect(secondOnInputChange).toHaveBeenCalledWith('Breaking');
        expect(secondOnSearch).toHaveBeenCalledWith(mockShows);
      });
    });
  });

  describe('Edge Cases', () => {
    it('should handle multiple consecutive searches', async () => {
      const user = userEvent.setup();
      (onInputChange as any).mockResolvedValue(mockShows);

      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} minChars={2} />);

      const input = screen.getByTestId('search-input');

      // First search
      await user.type(input, 'Breaking');
      await waitFor(() => expect(onInputChange).toHaveBeenCalledWith('Breaking'));
      expect(onSearch).toHaveBeenCalledWith(mockShows);

      // Clear and second search
      (onInputChange as any).mockClear();
      (onSearch as any).mockClear();
      await user.clear(input);
      await user.type(input, 'Better');

      await waitFor(() => expect(onInputChange).toHaveBeenCalledWith('Better'));
      expect(onSearch).toHaveBeenCalledWith(mockShows);
    });

    it('should handle rapid clearing and typing', async () => {
      const user = userEvent.setup();
      (onInputChange as any).mockResolvedValue(mockShows);

      render(<SearchBar<Show> onSearch={onSearch} onInputChange={onInputChange} minChars={2} />);

      const input = screen.getByTestId('search-input') as HTMLInputElement;
      await user.type(input, 'test');
      await user.clear(input);
      await user.type(input, 'Breaking Bad');

      expect(input.value).toBe('Breaking Bad');
    });
  });
});
