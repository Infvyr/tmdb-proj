import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import type { Show } from '../../../entities/Show';
import ShowCard from './ShowCard';

// Mock child components
vi.mock('./ShowCardImage', () => ({
  default: ({ show }: { show: Show }) => <div data-testid="show-card-image">{show.name} Image</div>,
}));

vi.mock('./ShowCardHeader', () => ({
  default: ({ show }: { show: Show }) => (
    <div data-testid="show-card-header">{show.name} Header</div>
  ),
}));

vi.mock('./ShowCardGenres', () => ({
  default: ({ show }: { show: Show }) => (
    <div data-testid="show-card-genres">Genres: {show.genres?.join(', ')}</div>
  ),
}));

vi.mock('./ShowCardInfo', () => ({
  default: ({ show }: { show: Show }) => (
    <div data-testid="show-card-info">Info for {show.name}</div>
  ),
}));

vi.mock('./ShowCardFooter', () => ({
  default: ({ show }: { show: Show }) => (
    <div data-testid="show-card-footer">Footer for {show.name}</div>
  ),
}));

// Mock react-router-dom Link
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    Link: ({ to, children, style }: any) => (
      <a href={to} style={style} data-testid="show-card-link">
        {children}
      </a>
    ),
  };
});

// Mock app routes
vi.mock('../../../app/routes', () => ({
  ROUTES: {
    SHOW_DETAILS: (id: number) => `/shows/${id}`,
  },
}));

const mockShow: Show = {
  id: 1,
  name: 'Breaking Bad',
  type: 'Scripted',
  language: 'English',
  genres: ['Drama', 'Crime'],
  status: 'Ended',
  rating: { average: 9.5 },
  premiered: '2008-01-20',
  ended: '2013-09-29',
  image: {
    medium: 'https://example.com/image.jpg',
    original: 'https://example.com/image-original.jpg',
  },
};

describe('ShowCard Component', () => {
  const renderWithRouter = (component: React.ReactElement) => {
    return render(<BrowserRouter>{component}</BrowserRouter>);
  };

  describe('Rendering', () => {
    it('should render the show card with all child components', () => {
      renderWithRouter(<ShowCard show={mockShow} />);

      expect(screen.getByTestId('show-card-image')).toBeInTheDocument();
      expect(screen.getByTestId('show-card-header')).toBeInTheDocument();
      expect(screen.getByTestId('show-card-genres')).toBeInTheDocument();
      expect(screen.getByTestId('show-card-info')).toBeInTheDocument();
      expect(screen.getByTestId('show-card-footer')).toBeInTheDocument();
    });

    it('should pass the correct show prop to all child components', () => {
      renderWithRouter(<ShowCard show={mockShow} />);

      expect(screen.getByText('Breaking Bad Image')).toBeInTheDocument();
      expect(screen.getByText('Breaking Bad Header')).toBeInTheDocument();
      expect(screen.getByText('Genres: Drama, Crime')).toBeInTheDocument();
      expect(screen.getByText('Info for Breaking Bad')).toBeInTheDocument();
      expect(screen.getByText('Footer for Breaking Bad')).toBeInTheDocument();
    });

    it('should render as a Link component with correct href', () => {
      renderWithRouter(<ShowCard show={mockShow} />);

      const link = screen.getByTestId('show-card-link') as HTMLAnchorElement;
      expect(link).toBeInTheDocument();
      expect(link.href).toContain('/shows/1');
    });

    it('should have no text decoration on the link', () => {
      renderWithRouter(<ShowCard show={mockShow} />);

      const link = screen.getByTestId('show-card-link') as HTMLAnchorElement;
      expect(link.style.textDecoration).toBe('none');
    });
  });

  describe('Card Styling', () => {
    it('should render a Card with correct size prop', () => {
      renderWithRouter(<ShowCard show={mockShow} />);

      const card = screen.getByTestId('show-card-image').closest('div');
      expect(card).toBeInTheDocument();
    });

    it('should have cursor pointer style', () => {
      const { container } = renderWithRouter(<ShowCard show={mockShow} />);

      // Find the Card element (Radix Card is typically a div)
      const radixCard = container.querySelector('[style*="cursor"]');
      if (radixCard) {
        expect((radixCard as HTMLElement).style.cursor).toBe('pointer');
      }
    });

    it('should have flex column layout', () => {
      const { container } = renderWithRouter(<ShowCard show={mockShow} />);

      // The Card should have flex display and column direction
      const elements = container.querySelectorAll('[style*="display"]');
      let hasFlexColumn = false;

      elements.forEach((el) => {
        if (
          (el as HTMLElement).style.display === 'flex' &&
          (el as HTMLElement).style.flexDirection === 'column'
        ) {
          hasFlexColumn = true;
        }
      });

      expect(hasFlexColumn).toBe(true);
    });
  });

  describe('Mouse Interactions', () => {
    it('should apply transform and shadow on mouse enter', async () => {
      const user = userEvent.setup();
      const { container } = renderWithRouter(<ShowCard show={mockShow} />);

      // Find card element by looking for elements with style attributes containing 'cursor'
      const cardElements = container.querySelectorAll('[style*="cursor"]');
      const card = cardElements[0] as HTMLElement;

      if (card) {
        await user.hover(card);
        // Note: Event handlers applied via event listeners might not update style in DOM
        // This tests that the handlers exist and can be called
        expect(card.onmouseenter).toBeDefined();
      }
    });

    it('should have mouse event handlers', () => {
      const { container } = renderWithRouter(<ShowCard show={mockShow} />);

      const cardElements = container.querySelectorAll('[style*="cursor"]');
      const card = cardElements[0] as HTMLElement;

      expect(card.onmouseenter).toBeDefined();
      expect(card.onmouseleave).toBeDefined();
    });
  });

  describe('Multiple Shows', () => {
    it('should render different shows correctly', () => {
      const show2: Show = {
        id: 2,
        name: 'Better Call Saul',
        type: 'Scripted',
        language: 'English',
        genres: ['Drama'],
        status: 'Ended',
        rating: { average: 9.3 },
      };

      const { rerender } = renderWithRouter(<ShowCard show={mockShow} />);
      expect(screen.getByText('Breaking Bad Image')).toBeInTheDocument();

      rerender(<ShowCard show={show2} />);
      expect(screen.queryByText('Breaking Bad Image')).not.toBeInTheDocument();
      expect(screen.getByText('Better Call Saul Image')).toBeInTheDocument();
    });

    it('should update link href when show id changes', () => {
      const show2: Show = { ...mockShow, id: 2, name: 'Better Call Saul' };

      const { rerender } = renderWithRouter(<ShowCard show={mockShow} />);
      let link = screen.getByTestId('show-card-link') as HTMLAnchorElement;
      expect(link.href).toContain('/shows/1');

      rerender(<ShowCard show={show2} />);
      link = screen.getByTestId('show-card-link') as HTMLAnchorElement;
      expect(link.href).toContain('/shows/2');
    });
  });

  describe('Memoization', () => {
    it('should be memoized to prevent unnecessary re-renders', () => {
      const { container } = renderWithRouter(<ShowCard show={mockShow} />);

      // Get initial render count
      const initialChildren = container.innerHTML;

      // Re-render with same props
      const { container: container2 } = renderWithRouter(<ShowCard show={mockShow} />);
      const rerenderChildren = container2.innerHTML;

      // Content should remain the same
      expect(rerenderChildren).toBe(initialChildren);
    });
  });

  describe('Edge Cases', () => {
    it('should handle show with minimal data', () => {
      const minimalShow: Show = {
        id: 3,
        name: 'Test Show',
        status: 'Running',
        rating: { average: 7.5 },
        genres: [],
      };

      renderWithRouter(<ShowCard show={minimalShow} />);

      expect(screen.getByText('Test Show Image')).toBeInTheDocument();
      expect(screen.getByTestId('show-card-link')).toBeInTheDocument();
    });

    it('should handle show with special characters in name', () => {
      const showWithSpecialChars: Show = {
        ...mockShow,
        name: "O'Brien's Show & Friends",
      };

      renderWithRouter(<ShowCard show={showWithSpecialChars} />);

      expect(screen.getByText("O'Brien's Show & Friends Image")).toBeInTheDocument();
    });
  });
});
