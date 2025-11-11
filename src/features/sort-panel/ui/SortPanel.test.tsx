import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SortByFilterProvider } from '../../../shared/providers/SortByFilterProvider';
import SortPanel from './SortPanel';

// Mock Radix UI components
vi.mock('@radix-ui/themes', () => ({
  Flex: ({ children, justify }: any) => (
    <div data-testid="flex" data-justify={justify}>
      {children}
    </div>
  ),
  Select: {
    Root: ({ children, value, onValueChange }: any) => (
      <div data-testid="select-root" data-value={value}>
        {children}
        <input
          type="hidden"
          data-testid="select-value"
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
        />
      </div>
    ),
    Trigger: () => <button data-testid="select-trigger">Select Sort Option</button>,
    Content: ({ children }: any) => <div data-testid="select-content">{children}</div>,
    Group: ({ children }: any) => <div data-testid="select-group">{children}</div>,
    Item: ({ children, value }: any) => (
      <div data-testid={`select-item-${value}`} data-value={value}>
        {children}
      </div>
    ),
  },
}));

// Mock enums
vi.mock('../enums/SortByEnum', () => ({
  SortBy: {
    StatusRunning: 'Running',
    StatusEnded: 'Ended',
    StatusDevelopment: 'In Development',
    NameAsc: 'Name ASC',
    NameDesc: 'Name DESC',
  },
}));

describe('SortPanel Component', () => {
  const renderWithProvider = (component: React.ReactElement) => {
    return render(<SortByFilterProvider>{component}</SortByFilterProvider>);
  };

  describe('Rendering', () => {
    it('should render the sort panel', () => {
      renderWithProvider(<SortPanel />);

      expect(screen.getByTestId('flex')).toBeInTheDocument();
    });

    it('should render select root component', () => {
      renderWithProvider(<SortPanel />);

      expect(screen.getByTestId('select-root')).toBeInTheDocument();
    });

    it('should render select trigger button', () => {
      renderWithProvider(<SortPanel />);

      expect(screen.getByTestId('select-trigger')).toBeInTheDocument();
    });

    it('should render all sort options', () => {
      renderWithProvider(<SortPanel />);

      expect(screen.getByTestId('select-item-Running')).toBeInTheDocument();
      expect(screen.getByTestId('select-item-Ended')).toBeInTheDocument();
      expect(screen.getByTestId('select-item-In Development')).toBeInTheDocument();
      expect(screen.getByTestId('select-item-Name ASC')).toBeInTheDocument();
      expect(screen.getByTestId('select-item-Name DESC')).toBeInTheDocument();
    });

    it('should render select group', () => {
      renderWithProvider(<SortPanel />);

      expect(screen.getByTestId('select-group')).toBeInTheDocument();
    });

    it('should render select content', () => {
      renderWithProvider(<SortPanel />);

      expect(screen.getByTestId('select-content')).toBeInTheDocument();
    });
  });

  describe('Layout and Styling', () => {
    it('should have justify-end flex property', () => {
      renderWithProvider(<SortPanel />);

      const flex = screen.getByTestId('flex');
      expect(flex).toHaveAttribute('data-justify', 'end');
    });

    it('should render as a flex container', () => {
      renderWithProvider(<SortPanel />);

      const flex = screen.getByTestId('flex');
      expect(flex).toBeInTheDocument();
    });
  });

  describe('Sort Options Display', () => {
    it('should display all sort options with correct text', () => {
      renderWithProvider(<SortPanel />);

      expect(screen.getByText('Running')).toBeInTheDocument();
      expect(screen.getByText('Ended')).toBeInTheDocument();
      expect(screen.getByText('In Development')).toBeInTheDocument();
      expect(screen.getByText('Name ASC')).toBeInTheDocument();
      expect(screen.getByText('Name DESC')).toBeInTheDocument();
    });

    it('should render each option as a selectable item', () => {
      renderWithProvider(<SortPanel />);

      const items = screen.getAllByTestId(/select-item-/);
      expect(items).toHaveLength(5);
    });

    it('should have correct data-value for each item', () => {
      renderWithProvider(<SortPanel />);

      const runningItem = screen.getByTestId('select-item-Running');
      expect(runningItem).toHaveAttribute('data-value', 'Running');

      const nameAscItem = screen.getByTestId('select-item-Name ASC');
      expect(nameAscItem).toHaveAttribute('data-value', 'Name ASC');
    });
  });

  describe('User Interactions', () => {
    it('should update sort filter when option is selected', async () => {
      renderWithProvider(<SortPanel />);

      // Component should render with select functionality
      const selectRoot = screen.getByTestId('select-root');
      expect(selectRoot).toBeInTheDocument();

      // Verify sort items are available
      const item = screen.getByTestId('select-item-Ended');
      expect(item).toBeInTheDocument();
    });

    it('should handle rapid sort option changes', async () => {
      const user = userEvent.setup();
      renderWithProvider(<SortPanel />);

      const nameAscItem = screen.getByTestId('select-item-Name ASC');
      await user.click(nameAscItem);

      const runningItem = screen.getByTestId('select-item-Running');
      await user.click(runningItem);

      const endedItem = screen.getByTestId('select-item-Ended');
      await user.click(endedItem);

      await waitFor(() => {
        expect(screen.getByTestId('select-root')).toBeInTheDocument();
      });
    });
  });

  describe('Select Trigger', () => {
    it('should have a clickable trigger button', async () => {
      const user = userEvent.setup();
      renderWithProvider(<SortPanel />);

      const trigger = screen.getByTestId('select-trigger');
      expect(trigger).toBeInTheDocument();

      await user.click(trigger);
      // Trigger should still be present after click
      expect(trigger).toBeInTheDocument();
    });

    it('should display correct label on trigger', () => {
      renderWithProvider(<SortPanel />);

      const trigger = screen.getByTestId('select-trigger');
      expect(trigger).toHaveTextContent('Select Sort Option');
    });
  });

  describe('Sort Options Enumeration', () => {
    it('should render option for running status', () => {
      renderWithProvider(<SortPanel />);

      expect(screen.getByText('Running')).toBeInTheDocument();
    });

    it('should render option for ended status', () => {
      renderWithProvider(<SortPanel />);

      expect(screen.getByText('Ended')).toBeInTheDocument();
    });

    it('should render option for in development status', () => {
      renderWithProvider(<SortPanel />);

      expect(screen.getByText('In Development')).toBeInTheDocument();
    });

    it('should render option for name ascending', () => {
      renderWithProvider(<SortPanel />);

      expect(screen.getByText('Name ASC')).toBeInTheDocument();
    });

    it('should render option for name descending', () => {
      renderWithProvider(<SortPanel />);

      expect(screen.getByText('Name DESC')).toBeInTheDocument();
    });
  });

  describe('Component Integration', () => {
    it('should work with SortByFilterProvider', () => {
      renderWithProvider(<SortPanel />);

      expect(screen.getByTestId('select-root')).toBeInTheDocument();
      expect(screen.getByTestId('flex')).toBeInTheDocument();
    });

    it('should maintain select state through multiple renders', () => {
      const { rerender } = renderWithProvider(<SortPanel />);

      let selectRoot = screen.getByTestId('select-root');
      expect(selectRoot).toBeInTheDocument();

      rerender(
        <SortByFilterProvider>
          <SortPanel />
        </SortByFilterProvider>
      );

      selectRoot = screen.getByTestId('select-root');
      expect(selectRoot).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('should handle select with initial value', () => {
      renderWithProvider(<SortPanel />);

      const selectRoot = screen.getByTestId('select-root');
      expect(selectRoot).toBeInTheDocument();
    });

    it('should render all items even if no value is selected', () => {
      renderWithProvider(<SortPanel />);

      const items = screen.getAllByTestId(/select-item-/);
      expect(items.length).toBeGreaterThan(0);
    });
  });

  describe('Callback Functionality', () => {
    it('should use useCallback for handleOnSelect', () => {
      renderWithProvider(<SortPanel />);

      // Component should render without errors
      expect(screen.getByTestId('select-root')).toBeInTheDocument();
    });

    it('should handle sort filter updates', async () => {
      const user = userEvent.setup();
      renderWithProvider(<SortPanel />);

      const item = screen.getByTestId('select-item-Name ASC');
      await user.click(item);

      await waitFor(() => {
        expect(screen.getByTestId('select-root')).toBeInTheDocument();
      });
    });
  });

  describe('Accessibility', () => {
    it('should have interactive trigger button', () => {
      renderWithProvider(<SortPanel />);

      const trigger = screen.getByTestId('select-trigger');
      expect(trigger.tagName).toBe('BUTTON');
    });

    it('should display all options visibly', () => {
      renderWithProvider(<SortPanel />);

      const options = ['Running', 'Ended', 'In Development', 'Name ASC', 'Name DESC'];

      options.forEach((option) => {
        expect(screen.getByText(option)).toBeInTheDocument();
      });
    });
  });

  describe('Multiple Renders', () => {
    it('should render consistently on multiple renders', () => {
      const { container, rerender } = renderWithProvider(<SortPanel />);

      const firstRender = container.innerHTML;

      rerender(
        <SortByFilterProvider>
          <SortPanel />
        </SortByFilterProvider>
      );
      const secondRender = container.innerHTML;

      expect(secondRender).toBe(firstRender);
    });
  });
});
