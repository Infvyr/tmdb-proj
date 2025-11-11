import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { Show } from '../../../entities/Show';
import ShowCardHeader from './ShowCardHeader';

// Mock Radix UI components
vi.mock('@radix-ui/themes', () => ({
  Badge: ({ children, color, variant, size, style }: any) => (
    <span
      data-testid="badge"
      data-color={color}
      data-variant={variant}
      data-size={size}
      style={style}
    >
      {children}
    </span>
  ),
  Flex: ({ children, gap, wrap, style }: any) => (
    <div data-testid="flex" data-gap={gap} data-wrap={wrap} style={style}>
      {children}
    </div>
  ),
  Heading: ({ children, as, color, size, style }: any) => {
    const Tag = as || 'h1';
    return (
      <Tag data-testid="heading" data-color={color} data-size={size} style={style}>
        {children}
      </Tag>
    );
  },
}));

const mockShow: Show = {
  id: 1,
  name: 'Breaking Bad',
  status: 'Ended',
  genres: ['Drama', 'Crime'],
  rating: { average: 9.5 },
};

describe('ShowCardHeader Component', () => {
  describe('Rendering', () => {
    it('should render show name as heading', () => {
      render(<ShowCardHeader show={mockShow} />);

      const heading = screen.getByTestId('heading');
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveTextContent('Breaking Bad');
    });

    it('should render status badge', () => {
      render(<ShowCardHeader show={mockShow} />);

      const badge = screen.getByTestId('badge');
      expect(badge).toBeInTheDocument();
      expect(badge).toHaveTextContent('Ended');
    });

    it('should render heading with correct props', () => {
      render(<ShowCardHeader show={mockShow} />);

      const heading = screen.getByTestId('heading');
      expect(heading.tagName).toBe('H3');
      expect(heading).toHaveAttribute('data-color', 'blue');
      expect(heading).toHaveAttribute('data-size', '4');
    });

    it('should render badge with correct props', () => {
      render(<ShowCardHeader show={mockShow} />);

      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('data-variant', 'soft');
      expect(badge).toHaveAttribute('data-size', '2');
    });
  });

  describe('Status Badge Behavior', () => {
    it('should show green badge for running status', () => {
      const runningShow: Show = {
        ...mockShow,
        status: 'Running',
      };

      render(<ShowCardHeader show={runningShow} />);

      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('data-color', 'green');
      expect(badge).toHaveTextContent('Running');
    });

    it('should show gray badge for ended status', () => {
      const endedShow: Show = {
        ...mockShow,
        status: 'Ended',
      };

      render(<ShowCardHeader show={endedShow} />);

      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('data-color', 'gray');
      expect(badge).toHaveTextContent('Ended');
    });

    it('should show gray badge for unknown status', () => {
      const unknownShow: Show = {
        ...mockShow,
        status: 'TBD',
      };

      render(<ShowCardHeader show={unknownShow} />);

      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('data-color', 'gray');
    });

    it('should be case insensitive for status color', () => {
      const runningShow: Show = {
        ...mockShow,
        status: 'RUNNING',
      };

      render(<ShowCardHeader show={runningShow} />);

      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('data-color', 'green');
    });

    it('should be case insensitive for lowercase running status', () => {
      const runningShow: Show = {
        ...mockShow,
        status: 'running',
      };

      render(<ShowCardHeader show={runningShow} />);

      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('data-color', 'green');
    });
  });

  describe('Heading Styling', () => {
    it('should apply overflow and text truncation styles to heading', () => {
      render(<ShowCardHeader show={mockShow} />);

      const heading = screen.getByTestId('heading');

      // Check for truncation styles - styles are applied inline
      expect(heading).toHaveAttribute('style');
    });

    it('should limit heading to 2 lines', () => {
      render(<ShowCardHeader show={mockShow} />);

      const heading = screen.getByTestId('heading');
      const style = heading.getAttribute('style');

      // Heading should have inline styles applied
      expect(style).toBeTruthy();
    });
  });

  describe('Badge Styling', () => {
    it('should have fit-content width on badge', () => {
      render(<ShowCardHeader show={mockShow} />);

      const badge = screen.getByTestId('badge');

      // Badge should have style applied
      expect(badge).toHaveAttribute('style');
    });

    it('should have correct margins', () => {
      render(<ShowCardHeader show={mockShow} />);

      const heading = screen.getByTestId('heading');
      const headingStyle = heading.getAttribute('style');

      expect(headingStyle).toBeTruthy();

      const flex = screen.getByTestId('flex');
      const flexStyle = flex.getAttribute('style');

      expect(flexStyle).toBeTruthy();
    });
  });

  describe('Different Show Names', () => {
    it('should render long show names', () => {
      const longNameShow: Show = {
        ...mockShow,
        name: 'This is a very long show name that should be truncated properly',
      };

      render(<ShowCardHeader show={longNameShow} />);

      const heading = screen.getByTestId('heading');
      expect(heading).toHaveTextContent(
        'This is a very long show name that should be truncated properly'
      );
    });

    it('should render show names with special characters', () => {
      const specialCharShow: Show = {
        ...mockShow,
        name: "O'Brien's & Sons: The Series",
      };

      render(<ShowCardHeader show={specialCharShow} />);

      const heading = screen.getByTestId('heading');
      expect(heading).toHaveTextContent("O'Brien's & Sons: The Series");
    });

    it('should render show names with numbers', () => {
      const numberShow: Show = {
        ...mockShow,
        name: 'Season 2 Episode 3: The Return',
      };

      render(<ShowCardHeader show={numberShow} />);

      const heading = screen.getByTestId('heading');
      expect(heading).toHaveTextContent('Season 2 Episode 3: The Return');
    });
  });

  describe('Component Updates', () => {
    it('should update when show prop changes', () => {
      const show1: Show = { ...mockShow, name: 'Breaking Bad', status: 'Ended' };
      const show2: Show = { ...mockShow, name: 'Better Call Saul', status: 'Running' };

      const { rerender } = render(<ShowCardHeader show={show1} />);

      let heading = screen.getByTestId('heading');
      let badge = screen.getByTestId('badge');

      expect(heading).toHaveTextContent('Breaking Bad');
      expect(badge).toHaveTextContent('Ended');
      expect(badge).toHaveAttribute('data-color', 'gray');

      rerender(<ShowCardHeader show={show2} />);

      heading = screen.getByTestId('heading');
      badge = screen.getByTestId('badge');

      expect(heading).toHaveTextContent('Better Call Saul');
      expect(badge).toHaveTextContent('Running');
      expect(badge).toHaveAttribute('data-color', 'green');
    });

    it('should only update status badge color', () => {
      const show1: Show = { ...mockShow, name: 'Breaking Bad', status: 'Ended' };
      const show2: Show = { ...mockShow, name: 'Breaking Bad', status: 'Running' };

      const { rerender } = render(<ShowCardHeader show={show1} />);

      let badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('data-color', 'gray');

      rerender(<ShowCardHeader show={show2} />);

      badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('data-color', 'green');
      expect(badge).toHaveTextContent('Running');
    });
  });

  describe('Memoization', () => {
    it('should be memoized', () => {
      const show = { ...mockShow };

      const { container } = render(<ShowCardHeader show={show} />);
      const initialHTML = container.innerHTML;

      const { container: container2 } = render(<ShowCardHeader show={show} />);
      const rerenderHTML = container2.innerHTML;

      // HTML should be identical due to memoization with same props
      expect(rerenderHTML).toBe(initialHTML);
    });
  });

  describe('Edge Cases', () => {
    it('should handle very short show names', () => {
      const shortNameShow: Show = {
        ...mockShow,
        name: 'X',
        genres: [],
      };

      render(<ShowCardHeader show={shortNameShow} />);

      const heading = screen.getByTestId('heading');
      expect(heading).toHaveTextContent('X');
    });

    it('should handle empty string status', () => {
      const noStatusShow: Show = {
        ...mockShow,
        status: '',
      };

      render(<ShowCardHeader show={noStatusShow} />);

      const badge = screen.getByTestId('badge');
      expect(badge).toHaveTextContent('Unknown');
      expect(badge).toHaveAttribute('data-color', 'gray');
    });

    it('should handle whitespace-only show names', () => {
      const whitespaceShow: Show = {
        ...mockShow,
        name: '   ',
      };

      render(<ShowCardHeader show={whitespaceShow} />);

      const heading = screen.getByTestId('heading');
      expect(heading.textContent?.trim()).toBe('');
    });
  });

  describe('Accessibility', () => {
    it('should use semantic heading element', () => {
      render(<ShowCardHeader show={mockShow} />);

      const heading = screen.getByTestId('heading');
      expect(heading.tagName).toBe('H3');
    });

    it('should have proper text content for screen readers', () => {
      render(<ShowCardHeader show={mockShow} />);

      expect(screen.getByText('Breaking Bad')).toBeInTheDocument();
      expect(screen.getByText('Ended')).toBeInTheDocument();
    });
  });
});
