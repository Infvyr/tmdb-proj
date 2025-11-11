import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { Show } from '../../../entities/Show';
import ShowCardInfo from './ShowCardInfo';

// Mock Radix UI components
vi.mock('@radix-ui/themes', () => ({
  Box: ({ children, style }: any) => (
    <div data-testid="box" style={style}>
      {children}
    </div>
  ),
  Text: ({ children, as, size, color }: any) => (
    <div data-testid="text" data-as={as} data-size={size} data-color={color}>
      {children}
    </div>
  ),
}));

// Mock the formatDate function
vi.mock('../../../lib/formatDate', () => ({
  formatDate: (dateString: string) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateString;
    }
  },
}));

describe('ShowCardInfo Component', () => {
  describe('Rendering', () => {
    it('should render info box', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        premiered: '2020-01-15',
      };

      render(<ShowCardInfo show={show} />);

      expect(screen.getByTestId('box')).toBeInTheDocument();
    });

    it('should render premiere date when available', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        premiered: '2020-01-15',
      };

      render(<ShowCardInfo show={show} />);

      expect(screen.getByText(/Premiered:/)).toBeInTheDocument();
      expect(screen.getByText(/Jan 15, 2020/)).toBeInTheDocument();
    });

    it('should show Unknown for premiere when not provided', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
      };

      render(<ShowCardInfo show={show} />);

      expect(screen.getByText(/Premiered:/)).toBeInTheDocument();
      expect(screen.getByText(/Unknown|N\/A/)).toBeInTheDocument();
    });
  });

  describe('End Date Display', () => {
    it('should render ended date when show has ended', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Ended',
        rating: { average: 8 },
        premiered: '2020-01-15',
        ended: '2023-12-25',
      };

      render(<ShowCardInfo show={show} />);

      expect(screen.getByText(/Ended:/)).toBeInTheDocument();
      expect(screen.getByText(/Dec 25, 2023/)).toBeInTheDocument();
    });

    it('should not render ended date when show is ongoing', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        premiered: '2020-01-15',
      };

      render(<ShowCardInfo show={show} />);

      expect(screen.queryByText(/Ended:/)).not.toBeInTheDocument();
    });

    it('should not render ended date when ended is null', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        premiered: '2020-01-15',
        ended: null,
      };

      render(<ShowCardInfo show={show} />);

      expect(screen.queryByText(/Ended:/)).not.toBeInTheDocument();
    });
  });

  describe('Multiple Dates Display', () => {
    it('should display both premiere and ended dates', () => {
      const show: Show = {
        id: 1,
        name: 'Finished Show',
        genres: [],
        status: 'Ended',
        rating: { average: 8 },
        premiered: '2018-05-10',
        ended: '2022-08-20',
      };

      render(<ShowCardInfo show={show} />);

      const textElements = screen.getAllByTestId('text');
      expect(textElements.length).toBeGreaterThanOrEqual(2);
      expect(screen.getByText(/Premiered:/)).toBeInTheDocument();
      expect(screen.getByText(/Ended:/)).toBeInTheDocument();
    });
  });

  describe('Date Formatting', () => {
    it('should format date as Mon DD, YYYY', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        premiered: '2015-03-25',
      };

      render(<ShowCardInfo show={show} />);

      expect(screen.getByText(/Mar 25, 2015/)).toBeInTheDocument();
    });

    it('should handle different months correctly', () => {
      const shows: Array<{ premiered: string; expectedMonth: string }> = [
        { premiered: '2020-01-15', expectedMonth: 'Jan' },
        { premiered: '2020-12-31', expectedMonth: 'Dec' },
        { premiered: '2020-06-01', expectedMonth: 'Jun' },
      ];

      shows.forEach(({ premiered, expectedMonth }) => {
        const { unmount } = render(
          <ShowCardInfo
            show={{
              id: 1,
              name: 'Test',
              genres: [],
              status: 'Running',
              rating: { average: 8 },
              premiered,
            }}
          />
        );

        expect(screen.getByText(new RegExp(expectedMonth))).toBeInTheDocument();
        unmount();
      });
    });
  });

  describe('Text Styling', () => {
    it('should render text with size 2', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        premiered: '2020-01-15',
      };

      render(<ShowCardInfo show={show} />);

      const textElements = screen.getAllByTestId('text');
      textElements.forEach((element) => {
        expect(element).toHaveAttribute('data-size', '2');
      });
    });

    it('should render text with gray color', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        premiered: '2020-01-15',
      };

      render(<ShowCardInfo show={show} />);

      const textElements = screen.getAllByTestId('text');
      textElements.forEach((element) => {
        expect(element).toHaveAttribute('data-color', 'gray');
      });
    });

    it('should render text as div elements', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        premiered: '2020-01-15',
      };

      render(<ShowCardInfo show={show} />);

      const textElements = screen.getAllByTestId('text');
      textElements.forEach((element) => {
        expect(element).toHaveAttribute('data-as', 'div');
      });
    });
  });

  describe('Container Styling', () => {
    it('should apply margin bottom to container', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        premiered: '2020-01-15',
      };

      render(<ShowCardInfo show={show} />);

      const box = screen.getByTestId('box');
      expect(box.style.marginBottom).toBe('12px');
    });
  });

  describe('Component Structure', () => {
    it('should have correct display name', () => {
      expect(ShowCardInfo.displayName).toBe('ShowCardInfo');
    });

    it('should be memoized', () => {
      expect(ShowCardInfo).toHaveProperty('$$typeof');
    });
  });

  describe('Edge Cases', () => {
    it('should handle show with both dates as undefined', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
      };

      render(<ShowCardInfo show={show} />);

      expect(screen.getByText(/Premiered:/)).toBeInTheDocument();
      expect(screen.getByText(/Unknown|N\/A/)).toBeInTheDocument();
      expect(screen.queryByText(/Ended:/)).not.toBeInTheDocument();
    });

    it('should handle show with empty string dates', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        premiered: '',
        ended: '',
      };

      render(<ShowCardInfo show={show} />);

      expect(screen.getByText(/Premiered:/)).toBeInTheDocument();
      expect(screen.getByText(/Unknown|N\/A/)).toBeInTheDocument();
    });

    it('should handle show that ended same day it premiered', () => {
      const show: Show = {
        id: 1,
        name: 'One Day Show',
        genres: [],
        status: 'Ended',
        rating: { average: 8 },
        premiered: '2020-01-15',
        ended: '2020-01-15',
      };

      render(<ShowCardInfo show={show} />);

      expect(screen.getByText(/Premiered:/)).toBeInTheDocument();
      expect(screen.getByText(/Ended:/)).toBeInTheDocument();
    });

    it('should handle various date formats', () => {
      const dates = ['2020-12-25', '2015-01-01', '2025-06-30'];

      dates.forEach((date) => {
        const { unmount } = render(
          <ShowCardInfo
            show={{
              id: 1,
              name: 'Test',
              genres: [],
              status: 'Running',
              rating: { average: 8 },
              premiered: date,
            }}
          />
        );

        expect(screen.getByText(/Premiered:/)).toBeInTheDocument();
        unmount();
      });
    });
  });
});
