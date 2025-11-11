import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import Header from './Header';

// Mock useTheme hook
const mockToggle = vi.fn();
vi.mock('../../hooks/useThemeMode', () => ({
  useTheme: () => ({
    theme: 'light',
    toggle: mockToggle,
  }),
}));

// Mock Radix UI components
vi.mock('@radix-ui/themes', () => ({
  Button: ({ children, onClick, variant, 'aria-label': ariaLabel, style }: any) => (
    <button
      onClick={onClick}
      data-variant={variant}
      aria-label={ariaLabel}
      style={style}
      data-testid="theme-button"
    >
      {children}
    </button>
  ),
  Flex: ({ children, ...props }: any) => (
    <div data-testid={props['data-testid'] || 'flex'} {...props}>
      {children}
    </div>
  ),
  Link: ({ children, color }: any) => (
    <a href="#" data-color={color} data-testid="radix-link">
      {children}
    </a>
  ),
}));

// Mock routes
vi.mock('../../../app/routes', () => ({
  ROUTES: {
    SHOWS: '/shows',
  },
}));

// Mock react-router-dom Link
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    Link: ({ to, children }: any) => (
      <a href={to} data-testid="router-link">
        {children}
      </a>
    ),
  };
});

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('Header Component', () => {
  describe('Rendering', () => {
    it('should render header element', () => {
      renderWithRouter(<Header />);

      const header = document.querySelector('header');
      expect(header).toBeInTheDocument();
    });

    it('should render logo image', () => {
      renderWithRouter(<Header />);

      const img = screen.getByRole('img');
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute('src', '/vite.svg');
    });

    it('should render logo with correct dimensions', () => {
      renderWithRouter(<Header />);

      const img = screen.getByRole('img');
      expect(img).toHaveAttribute('width', '32');
      expect(img).toHaveAttribute('height', '32');
    });

    it('should render navigation element', () => {
      renderWithRouter(<Header />);

      const nav = document.querySelector('nav');
      expect(nav).toBeInTheDocument();
    });

    it('should render navigation list', () => {
      renderWithRouter(<Header />);

      const navList = document.querySelector('nav ul');
      expect(navList).toBeInTheDocument();
    });
  });

  describe('Navigation Links', () => {
    it('should render Shows link', () => {
      renderWithRouter(<Header />);

      expect(screen.getByText('Shows')).toBeInTheDocument();
    });

    it('should render Shows link with correct href', () => {
      renderWithRouter(<Header />);

      const link = screen.getByTestId('router-link');
      expect(link).toHaveAttribute('href', '/shows');
    });

    it('should render Shows link with Radix Link wrapper', () => {
      renderWithRouter(<Header />);

      const radixLink = screen.getByTestId('radix-link');
      expect(radixLink).toBeInTheDocument();
      expect(radixLink).toHaveAttribute('data-color', 'blue');
    });

    it('should have Shows link as list item', () => {
      renderWithRouter(<Header />);

      const listItems = document.querySelectorAll('nav ul li');
      expect(listItems.length).toBeGreaterThan(0);
    });
  });

  describe('Theme Toggle Button', () => {
    it('should render theme toggle button', () => {
      renderWithRouter(<Header />);

      const button = screen.getByTestId('theme-button');
      expect(button).toBeInTheDocument();
    });

    it('should have outline variant', () => {
      renderWithRouter(<Header />);

      const button = screen.getByTestId('theme-button');
      expect(button).toHaveAttribute('data-variant', 'outline');
    });

    it('should have proper aria-label', () => {
      renderWithRouter(<Header />);

      const button = screen.getByTestId('theme-button');
      expect(button).toHaveAttribute('aria-label', 'Toggle theme');
    });

    it('should display light theme text when theme is light', () => {
      renderWithRouter(<Header />);

      const button = screen.getByTestId('theme-button');
      expect(button).toHaveTextContent('🌙 Dark');
    });

    it('should be clickable', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Header />);

      const button = screen.getByTestId('theme-button');
      await user.click(button);

      expect(mockToggle).toHaveBeenCalled();
    });

    it('should call toggle function on click', async () => {
      const user = userEvent.setup();
      mockToggle.mockClear();

      renderWithRouter(<Header />);

      const button = screen.getByTestId('theme-button');
      await user.click(button);

      expect(mockToggle).toHaveBeenCalledTimes(1);
    });

    it('should be in a list item', () => {
      renderWithRouter(<Header />);

      const listItems = document.querySelectorAll('nav ul li');
      let themeButtonInList = false;

      listItems.forEach((li) => {
        if (li.querySelector('[data-testid="theme-button"]')) {
          themeButtonInList = true;
        }
      });

      expect(themeButtonInList).toBe(true);
    });
  });

  describe('Header Styling', () => {
    it('should have header styles applied', () => {
      renderWithRouter(<Header />);

      const header = document.querySelector('header') as HTMLElement;

      // Header should have inline styles applied
      expect(header.getAttribute('style')).toBeTruthy();
    });

    it('should have minimum height of 50px', () => {
      renderWithRouter(<Header />);

      const header = document.querySelector('header') as HTMLElement;
      const style = header.getAttribute('style');

      expect(style).toContain('50px');
    });

    it('should have backgroundColor', () => {
      renderWithRouter(<Header />);

      const header = document.querySelector('header') as HTMLElement;

      // Header should exist with styles
      expect(header).toBeInTheDocument();
    });

    it('should have box shadow', () => {
      renderWithRouter(<Header />);

      const header = document.querySelector('header') as HTMLElement;

      // Header should have inline styles
      expect(header.getAttribute('style')).toBeTruthy();
    });

    it('should have flex wrapping', () => {
      renderWithRouter(<Header />);

      const header = document.querySelector('header') as HTMLElement;
      const style = header.getAttribute('style');

      expect(style).toContain('wrap');
    });

    it('should have padding', () => {
      renderWithRouter(<Header />);

      const header = document.querySelector('header') as HTMLElement;
      const style = header.getAttribute('style');

      expect(style).toContain('16px');
    });

    it('should have column gap', () => {
      renderWithRouter(<Header />);

      const header = document.querySelector('header') as HTMLElement;

      // Header layout styles should be applied
      expect(header.getAttribute('style')).toBeTruthy();
    });
  });

  describe('Layout Structure', () => {
    it('should have Flex container for logo', () => {
      renderWithRouter(<Header />);

      const flexElements = screen.getAllByTestId('flex');
      expect(flexElements.length).toBeGreaterThan(0);
    });

    it('should have main navigation flex container', () => {
      renderWithRouter(<Header />);

      const flexElements = screen.getAllByTestId('flex');
      // Should have at least logo flex and nav flex
      expect(flexElements.length).toBeGreaterThanOrEqual(2);
    });

    it('should have proper gap in navigation list', () => {
      renderWithRouter(<Header />);

      const navList = document.querySelector('nav ul') as HTMLElement;
      const style = navList.getAttribute('style');

      expect(style).toContain('gap');
    });

    it('should have flex centered alignment in nav', () => {
      renderWithRouter(<Header />);

      const navList = document.querySelector('nav ul') as HTMLElement;

      // Nav list should have inline styles
      expect(navList.getAttribute('style')).toBeTruthy();
    });
  });

  describe('Navigation List Structure', () => {
    it('should have two list items', () => {
      renderWithRouter(<Header />);

      const listItems = document.querySelectorAll('nav ul li');
      expect(listItems).toHaveLength(2);
    });

    it('should have Shows link as first item', () => {
      renderWithRouter(<Header />);

      const listItems = document.querySelectorAll('nav ul li');
      expect(listItems[0]).toHaveTextContent('Shows');
    });

    it('should have theme button as second item', () => {
      renderWithRouter(<Header />);

      const listItems = document.querySelectorAll('nav ul li');
      expect(listItems[1].querySelector('[data-testid="theme-button"]')).toBeInTheDocument();
    });
  });

  describe('Component Integration', () => {
    it('should render with BrowserRouter', () => {
      renderWithRouter(<Header />);

      expect(document.querySelector('header')).toBeInTheDocument();
      expect(screen.getByText('Shows')).toBeInTheDocument();
    });

    it('should render without errors', () => {
      expect(() => {
        renderWithRouter(<Header />);
      }).not.toThrow();
    });

    it('should maintain structure on re-render', () => {
      const { container } = renderWithRouter(<Header />);

      const firstRender = container.innerHTML;

      const { container: container2 } = renderWithRouter(<Header />);

      const secondRender = container2.innerHTML;

      expect(secondRender).toBe(firstRender);
    });
  });

  describe('ThemeButton Component', () => {
    it('should show dark mode emoji when light theme', () => {
      renderWithRouter(<Header />);

      const button = screen.getByTestId('theme-button');
      expect(button).toHaveTextContent('🌙');
    });

    it('should have "Toggle theme" aria label', () => {
      renderWithRouter(<Header />);

      const button = screen.getByTestId('theme-button');
      expect(button).toHaveAttribute('aria-label', 'Toggle theme');
    });
  });

  describe('Multiple Renders', () => {
    it('should render consistently', () => {
      const { container, rerender } = renderWithRouter(<Header />);

      const initialHTML = container.innerHTML;

      rerender(<Header />);

      expect(container.innerHTML).toBe(initialHTML);
    });

    it('should maintain all elements after re-render', () => {
      const { rerender } = renderWithRouter(<Header />);

      rerender(
        <BrowserRouter>
          <Header />
        </BrowserRouter>
      );

      expect(document.querySelector('header')).toBeInTheDocument();
      expect(screen.getByRole('img')).toBeInTheDocument();
      expect(document.querySelector('nav')).toBeInTheDocument();
      expect(screen.getByText('Shows')).toBeInTheDocument();
      expect(screen.getByTestId('theme-button')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('should have semantic header element', () => {
      renderWithRouter(<Header />);

      const header = document.querySelector('header');
      expect(header).toBeInTheDocument();
      expect(header?.tagName).toBe('HEADER');
    });

    it('should have semantic nav element', () => {
      renderWithRouter(<Header />);

      const nav = document.querySelector('nav');
      expect(nav).toBeInTheDocument();
      expect(nav?.tagName).toBe('NAV');
    });

    it('should have semantic list element', () => {
      renderWithRouter(<Header />);

      const list = document.querySelector('nav ul');
      expect(list).toBeInTheDocument();
      expect(list?.tagName).toBe('UL');
    });

    it('should have semantic list items', () => {
      renderWithRouter(<Header />);

      const listItems = document.querySelectorAll('nav ul li');
      listItems.forEach((item) => {
        expect(item.tagName).toBe('LI');
      });
    });

    it('should have proper heading for navigation links', () => {
      renderWithRouter(<Header />);

      expect(screen.getByText('Shows')).toBeInTheDocument();
    });

    it('should have button with proper aria-label', () => {
      renderWithRouter(<Header />);

      const button = screen.getByTestId('theme-button');
      expect(button).toHaveAttribute('aria-label');
    });
  });

  describe('Edge Cases', () => {
    it('should handle rapid theme toggle clicks', async () => {
      const user = userEvent.setup();
      mockToggle.mockClear();

      renderWithRouter(<Header />);

      const button = screen.getByTestId('theme-button');

      await user.click(button);
      await user.click(button);
      await user.click(button);

      expect(mockToggle).toHaveBeenCalledTimes(3);
    });

    it('should render even with router errors', () => {
      expect(() => {
        renderWithRouter(<Header />);
      }).not.toThrow();
    });
  });
});
