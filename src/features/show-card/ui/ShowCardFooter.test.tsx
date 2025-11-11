import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { Show } from '../../../entities/Show';
import ShowCardFooter from './ShowCardFooter';

// Mock Radix UI components
vi.mock('@radix-ui/themes', () => ({
  Badge: ({ children, color, variant, size }: any) => (
    <div data-testid="badge" data-color={color} data-variant={variant} data-size={size}>
      {children}
    </div>
  ),
  Flex: ({ children, gap, wrap, style }: any) => (
    <div data-testid="flex" data-gap={gap} data-wrap={wrap} style={style}>
      {children}
    </div>
  ),
}));

describe('ShowCardFooter Component', () => {
  describe('Rendering', () => {
    it('should render footer when externals exist', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        externals: {
          tvrage: 123,
          thetvdb: 456,
        },
      };

      render(<ShowCardFooter show={show} />);

      expect(screen.getByTestId('flex')).toBeInTheDocument();
    });

    it('should not render footer when no externals exist', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
      };

      const { container } = render(<ShowCardFooter show={show} />);

      expect(container.firstChild).toBeNull();
    });

    it('should not render footer when externals object is empty', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        externals: {},
      };

      const { container } = render(<ShowCardFooter show={show} />);

      expect(container.firstChild).toBeNull();
    });
  });

  describe('TVRage Badge', () => {
    it('should render TVRage badge when tvrage exists', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        externals: {
          tvrage: 12345,
          thetvdb: 456,
        },
      };

      render(<ShowCardFooter show={show} />);

      expect(screen.getByText(/TVRage: 12345/)).toBeInTheDocument();
    });

    it('should not render TVRage badge when tvrage does not exist', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        externals: {
          thetvdb: 456,
        },
      };

      render(<ShowCardFooter show={show} />);

      expect(screen.queryByText(/TVRage/)).not.toBeInTheDocument();
    });

    it('should display correct TVRage ID', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        externals: {
          tvrage: 99999,
        },
      };

      render(<ShowCardFooter show={show} />);

      expect(screen.getByText('TVRage: 99999')).toBeInTheDocument();
    });
  });

  describe('TheTVDB Badge', () => {
    it('should render TheTVDB badge when thetvdb exists', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        externals: {
          tvrage: 123,
          thetvdb: 54321,
        },
      };

      render(<ShowCardFooter show={show} />);

      expect(screen.getByText(/TheTVDB: 54321/)).toBeInTheDocument();
    });

    it('should not render TheTVDB badge when thetvdb does not exist', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        externals: {
          tvrage: 123,
        },
      };

      render(<ShowCardFooter show={show} />);

      expect(screen.queryByText(/TheTVDB/)).not.toBeInTheDocument();
    });

    it('should display correct TheTVDB ID', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        externals: {
          thetvdb: 11111,
        },
      };

      render(<ShowCardFooter show={show} />);

      expect(screen.getByText('TheTVDB: 11111')).toBeInTheDocument();
    });
  });

  describe('Multiple Badges', () => {
    it('should render both badges when both externals exist', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        externals: {
          tvrage: 111,
          thetvdb: 222,
        },
      };

      render(<ShowCardFooter show={show} />);

      const badges = screen.getAllByTestId('badge');
      expect(badges).toHaveLength(2);
    });
  });

  describe('Badge Styling', () => {
    it('should apply correct colors to badges', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        externals: {
          tvrage: 123,
          thetvdb: 456,
        },
      };

      render(<ShowCardFooter show={show} />);

      const badges = screen.getAllByTestId('badge');
      expect(badges[0]).toHaveAttribute('data-color', 'blue');
      expect(badges[1]).toHaveAttribute('data-color', 'violet');
    });

    it('should apply outline variant to badges', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        externals: {
          tvrage: 123,
          thetvdb: 456,
        },
      };

      render(<ShowCardFooter show={show} />);

      const badges = screen.getAllByTestId('badge');
      badges.forEach((badge) => {
        expect(badge).toHaveAttribute('data-variant', 'outline');
      });
    });
  });

  describe('Component Structure', () => {
    it('should have correct display name', () => {
      expect(ShowCardFooter.displayName).toBe('ShowCardFooter');
    });

    it('should be memoized', () => {
      expect(ShowCardFooter).toHaveProperty('$$typeof');
    });
  });

  describe('Edge Cases', () => {
    it('should handle show with only IMDB external', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        externals: {
          imdb: 'tt1234567',
        },
      };

      const { container } = render(<ShowCardFooter show={show} />);

      expect(container.firstChild).toBeNull();
    });

    it('should handle undefined externals gracefully', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        externals: undefined,
      };

      const { container } = render(<ShowCardFooter show={show} />);

      expect(container.firstChild).toBeNull();
    });

    it('should render with zero as external ID', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        externals: {
          tvrage: 0,
        },
      };

      const { container } = render(<ShowCardFooter show={show} />);

      // TVRage ID 0 is falsy, so footer should not render
      expect(container.firstChild).toBeNull();
    });
  });
});
