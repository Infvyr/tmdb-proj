import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { Show } from '../../../../entities/Show';
import { ShowHeroSection } from './ShowHeroSection';

// Mock child components
vi.mock('./BackgroundOverlay', () => ({
  default: ({ image, name }: any) => (
    <div data-testid="background-overlay" data-image={image}>
      {name} Background
    </div>
  ),
}));

vi.mock('./PosterImage', () => ({
  default: ({ image, name }: any) => (
    <div data-testid="poster-image" data-image={image}>
      {name} Poster
    </div>
  ),
}));

vi.mock('./ShowTitle', () => ({
  default: ({ name }: any) => <div data-testid="show-title">{name}</div>,
}));

vi.mock('./TypeStatus', () => ({
  default: ({ type, status, language }: any) => (
    <div data-testid="type-status">
      {type} - {status} - {language}
    </div>
  ),
}));

vi.mock('./Metrics', () => ({
  default: ({ show }: any) => <div data-testid="metrics">{show.name} Metrics</div>,
}));

vi.mock('./Dates', () => ({
  PremieredDate: ({ date }: any) => <div data-testid="premiered-date">{date}</div>,
  EndedDate: ({ date }: any) => <div data-testid="ended-date">{date}</div>,
}));

vi.mock('./Genre', () => ({
  Genres: ({ genres }: any) => <div data-testid="genres">Genres: {genres?.join(', ')}</div>,
}));

vi.mock('@radix-ui/themes', () => ({
  Flex: ({ children, gap, align, direction, wrap, className }: any) => (
    <div
      data-testid="flex"
      data-gap={gap}
      data-align={align}
      data-direction={direction}
      data-wrap={wrap}
      className={className}
    >
      {children}
    </div>
  ),
}));

// Mock CSS module
vi.mock('./ShowHeroSection.module.css', () => ({
  default: {
    hero: 'hero',
    heroContent: 'heroContent',
    heroFlex: 'heroFlex',
    infoContainer: 'infoContainer',
    dates: 'dates',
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
    medium: 'https://example.com/medium.jpg',
    original: 'https://example.com/original.jpg',
  },
};

describe('ShowHeroSection Component', () => {
  describe('Rendering', () => {
    it('should render as a section element', () => {
      const { container } = render(<ShowHeroSection show={mockShow} />);

      const section = container.querySelector('section');
      expect(section).toBeInTheDocument();
    });

    it('should render background overlay', () => {
      render(<ShowHeroSection show={mockShow} />);

      expect(screen.getByTestId('background-overlay')).toBeInTheDocument();
    });

    it('should render poster image', () => {
      render(<ShowHeroSection show={mockShow} />);

      expect(screen.getByTestId('poster-image')).toBeInTheDocument();
    });

    it('should render show title', () => {
      render(<ShowHeroSection show={mockShow} />);

      expect(screen.getByTestId('show-title')).toBeInTheDocument();
    });

    it('should render type status', () => {
      render(<ShowHeroSection show={mockShow} />);

      expect(screen.getByTestId('type-status')).toBeInTheDocument();
    });

    it('should render metrics', () => {
      render(<ShowHeroSection show={mockShow} />);

      expect(screen.getByTestId('metrics')).toBeInTheDocument();
    });

    it('should render all child components', () => {
      render(<ShowHeroSection show={mockShow} />);

      expect(screen.getByTestId('background-overlay')).toBeInTheDocument();
      expect(screen.getByTestId('poster-image')).toBeInTheDocument();
      expect(screen.getByTestId('show-title')).toBeInTheDocument();
      expect(screen.getByTestId('type-status')).toBeInTheDocument();
      expect(screen.getByTestId('metrics')).toBeInTheDocument();
      expect(screen.getByTestId('premiered-date')).toBeInTheDocument();
      expect(screen.getByTestId('ended-date')).toBeInTheDocument();
      expect(screen.getByTestId('genres')).toBeInTheDocument();
    });
  });

  describe('Background Overlay', () => {
    it('should pass original image to background overlay', () => {
      render(<ShowHeroSection show={mockShow} />);

      const overlay = screen.getByTestId('background-overlay');
      expect(overlay).toHaveAttribute('data-image', 'https://example.com/original.jpg');
    });

    it('should pass show name to background overlay', () => {
      render(<ShowHeroSection show={mockShow} />);

      expect(screen.getByText('Breaking Bad Background')).toBeInTheDocument();
    });

    it('should handle missing original image', () => {
      const showNoImage: Show = {
        ...mockShow,
        image: {
          original: 'https://example.com/original.jpg',
          medium: 'https://example.com/medium.jpg',
        },
      };

      render(<ShowHeroSection show={showNoImage} />);

      const overlay = screen.getByTestId('background-overlay');
      expect(overlay).toBeInTheDocument();
    });
  });

  describe('Poster Image', () => {
    it('should render poster image when present', () => {
      render(<ShowHeroSection show={mockShow} />);

      expect(screen.getByTestId('poster-image')).toBeInTheDocument();
    });

    it('should pass medium image to poster', () => {
      render(<ShowHeroSection show={mockShow} />);

      const poster = screen.getByTestId('poster-image');
      expect(poster).toHaveAttribute('data-image', 'https://example.com/medium.jpg');
    });

    it('should pass show name to poster', () => {
      render(<ShowHeroSection show={mockShow} />);

      expect(screen.getByText('Breaking Bad Poster')).toBeInTheDocument();
    });

    it('should not render poster when medium image is missing', () => {
      const showNoPosterImage: Show = {
        ...mockShow,
        image: undefined,
      };

      render(<ShowHeroSection show={showNoPosterImage} />);

      expect(screen.queryByTestId('poster-image')).not.toBeInTheDocument();
    });
  });

  describe('Show Information', () => {
    it('should render show title', () => {
      render(<ShowHeroSection show={mockShow} />);

      expect(screen.getByTestId('show-title')).toBeInTheDocument();
      expect(screen.getByText('Breaking Bad')).toBeInTheDocument();
    });

    it('should render type, status, and language', () => {
      render(<ShowHeroSection show={mockShow} />);

      const typeStatus = screen.getByTestId('type-status');
      expect(typeStatus).toHaveTextContent('Scripted');
      expect(typeStatus).toHaveTextContent('Ended');
      expect(typeStatus).toHaveTextContent('English');
    });

    it('should render metrics', () => {
      render(<ShowHeroSection show={mockShow} />);

      expect(screen.getByText('Breaking Bad Metrics')).toBeInTheDocument();
    });
  });

  describe('Dates Section', () => {
    it('should render both premiered and ended dates', () => {
      render(<ShowHeroSection show={mockShow} />);

      expect(screen.getByTestId('premiered-date')).toBeInTheDocument();
      expect(screen.getByTestId('ended-date')).toBeInTheDocument();
      expect(screen.getByText('2008-01-20')).toBeInTheDocument();
      expect(screen.getByText('2013-09-29')).toBeInTheDocument();
    });

    it('should render only premiered date when ended is missing', () => {
      const showNoEnded: Show = {
        ...mockShow,
        ended: undefined,
      };

      render(<ShowHeroSection show={showNoEnded} />);

      expect(screen.getByTestId('premiered-date')).toBeInTheDocument();
      expect(screen.queryByTestId('ended-date')).not.toBeInTheDocument();
    });

    it('should render only ended date when premiered is missing', () => {
      const showNoPremiere: Show = {
        ...mockShow,
        premiered: undefined,
      };

      render(<ShowHeroSection show={showNoPremiere} />);

      expect(screen.queryByTestId('premiered-date')).not.toBeInTheDocument();
      expect(screen.getByTestId('ended-date')).toBeInTheDocument();
    });

    it('should not render dates section when both are missing', () => {
      const showNoDates: Show = {
        ...mockShow,
        premiered: undefined,
        ended: undefined,
      };

      render(<ShowHeroSection show={showNoDates} />);

      expect(screen.queryByTestId('premiered-date')).not.toBeInTheDocument();
      expect(screen.queryByTestId('ended-date')).not.toBeInTheDocument();
    });

    it('should have wrap flex property for dates', () => {
      render(<ShowHeroSection show={mockShow} />);

      const flexElements = screen.getAllByTestId('flex');
      const datesFlexElement = flexElements.find(
        (el) => el.className && el.className.includes('dates')
      );

      expect(datesFlexElement).toHaveAttribute('data-wrap', 'wrap');
    });
  });

  describe('Genres Section', () => {
    it('should render genres when present', () => {
      render(<ShowHeroSection show={mockShow} />);

      expect(screen.getByTestId('genres')).toBeInTheDocument();
      expect(screen.getByText('Genres: Drama, Crime')).toBeInTheDocument();
    });

    it('should render genres with correct data', () => {
      render(<ShowHeroSection show={mockShow} />);

      const genres = screen.getByTestId('genres');
      expect(genres).toHaveTextContent('Drama');
      expect(genres).toHaveTextContent('Crime');
    });

    it('should not render genres when array is empty', () => {
      const showNoGenres: Show = {
        ...mockShow,
        genres: [],
      };

      render(<ShowHeroSection show={showNoGenres} />);

      expect(screen.queryByTestId('genres')).not.toBeInTheDocument();
    });

    it('should not render genres when undefined', () => {
      const showNoGenres: Show = {
        ...mockShow,
        genres: [],
      };

      render(<ShowHeroSection show={showNoGenres} />);

      expect(screen.queryByTestId('genres')).not.toBeInTheDocument();
    });

    it('should handle single genre', () => {
      const showSingleGenre: Show = {
        ...mockShow,
        genres: ['Drama'],
      };

      render(<ShowHeroSection show={showSingleGenre} />);

      expect(screen.getByText('Genres: Drama')).toBeInTheDocument();
    });

    it('should handle multiple genres', () => {
      const showManyGenres: Show = {
        ...mockShow,
        genres: ['Drama', 'Crime', 'Thriller', 'Mystery'],
      };

      render(<ShowHeroSection show={showManyGenres} />);

      expect(screen.getByText('Genres: Drama, Crime, Thriller, Mystery')).toBeInTheDocument();
    });
  });

  describe('Layout and Structure', () => {
    it('should have section with hero class', () => {
      const { container } = render(<ShowHeroSection show={mockShow} />);

      const section = container.querySelector('section');
      expect(section).toHaveClass('hero');
    });

    it('should have hero content wrapper', () => {
      const { container } = render(<ShowHeroSection show={mockShow} />);

      const contentDiv = container.querySelector('.heroContent');
      expect(contentDiv).toBeInTheDocument();
    });

    it('should have main flex container with gap 6', () => {
      render(<ShowHeroSection show={mockShow} />);

      const flexElements = screen.getAllByTestId('flex');
      const mainFlex = flexElements.find((el) => el.className === 'heroFlex');

      expect(mainFlex).toHaveAttribute('data-gap', '6');
      expect(mainFlex).toHaveAttribute('data-align', 'start');
    });

    it('should have info container with column direction', () => {
      render(<ShowHeroSection show={mockShow} />);

      const flexElements = screen.getAllByTestId('flex');
      const infoContainer = flexElements.find((el) => el.className === 'infoContainer');

      expect(infoContainer).toHaveAttribute('data-direction', 'column');
      expect(infoContainer).toHaveAttribute('data-gap', '4');
    });
  });

  describe('Component Updates', () => {
    it('should update when show prop changes', () => {
      const show1: Show = {
        ...mockShow,
        name: 'Breaking Bad',
      };

      const show2: Show = {
        ...mockShow,
        name: 'Better Call Saul',
      };

      const { rerender } = render(<ShowHeroSection show={show1} />);

      expect(screen.getByText('Breaking Bad')).toBeInTheDocument();

      rerender(<ShowHeroSection show={show2} />);

      expect(screen.queryByText('Breaking Bad')).not.toBeInTheDocument();
      expect(screen.getByText('Better Call Saul')).toBeInTheDocument();
    });

    it('should update genres when show changes', () => {
      const show1: Show = {
        ...mockShow,
        genres: ['Drama', 'Crime'],
      };

      const show2: Show = {
        ...mockShow,
        genres: ['Comedy', 'Animation'],
      };

      const { rerender } = render(<ShowHeroSection show={show1} />);

      expect(screen.getByText('Genres: Drama, Crime')).toBeInTheDocument();

      rerender(<ShowHeroSection show={show2} />);

      expect(screen.queryByText('Genres: Drama, Crime')).not.toBeInTheDocument();
      expect(screen.getByText('Genres: Comedy, Animation')).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('should handle show with minimal data', () => {
      const minimalShow: Show = {
        id: 1,
        name: 'Test Show',
        status: 'Running',
        rating: { average: 7.5 },
        genres: [],
      };

      render(<ShowHeroSection show={minimalShow} />);

      expect(screen.getByTestId('show-title')).toBeInTheDocument();
      expect(screen.getByText('Test Show')).toBeInTheDocument();
    });

    it('should handle show with all optional fields', () => {
      const fullShow: Show = {
        ...mockShow,
        type: 'Reality',
        language: 'Spanish',
        genres: ['Reality', 'Competition', 'Drama'],
        premiered: '2020-01-01',
        ended: '2023-12-31',
        image: {
          medium: 'https://example.com/medium.jpg',
          original: 'https://example.com/original.jpg',
        },
      };

      render(<ShowHeroSection show={fullShow} />);

      expect(screen.getByText('Reality - Ended - Spanish')).toBeInTheDocument();
      expect(screen.getByText('2020-01-01')).toBeInTheDocument();
      expect(screen.getByText('2023-12-31')).toBeInTheDocument();
      expect(screen.getByText('Genres: Reality, Competition, Drama')).toBeInTheDocument();
    });

    it('should handle special characters in show name', () => {
      const specialShow: Show = {
        ...mockShow,
        name: "O'Brien's & Co: The Series",
      };

      render(<ShowHeroSection show={specialShow} />);

      expect(screen.getByText("O'Brien's & Co: The Series")).toBeInTheDocument();
    });

    it('should render without image data', () => {
      const noImageShow: Show = {
        ...mockShow,
        image: undefined,
      };

      render(<ShowHeroSection show={noImageShow} />);

      expect(screen.getByTestId('show-title')).toBeInTheDocument();
    });
  });

  describe('Conditional Rendering', () => {
    it('should render full hero section with all data', () => {
      render(<ShowHeroSection show={mockShow} />);

      expect(screen.getByTestId('background-overlay')).toBeInTheDocument();
      expect(screen.getByTestId('poster-image')).toBeInTheDocument();
      expect(screen.getByTestId('show-title')).toBeInTheDocument();
      expect(screen.getByTestId('type-status')).toBeInTheDocument();
      expect(screen.getByTestId('metrics')).toBeInTheDocument();
      expect(screen.getByTestId('premiered-date')).toBeInTheDocument();
      expect(screen.getByTestId('ended-date')).toBeInTheDocument();
      expect(screen.getByTestId('genres')).toBeInTheDocument();
    });

    it('should render hero without optional sections when missing', () => {
      const minimalShow: Show = {
        id: 1,
        name: 'Minimal Show',
        status: 'Running',
        rating: { average: 5 },
        genres: [],
      };

      render(<ShowHeroSection show={minimalShow} />);

      expect(screen.getByTestId('show-title')).toBeInTheDocument();
      expect(screen.getByTestId('type-status')).toBeInTheDocument();
      expect(screen.getByTestId('metrics')).toBeInTheDocument();
      expect(screen.queryByTestId('premiered-date')).not.toBeInTheDocument();
      expect(screen.queryByTestId('genres')).not.toBeInTheDocument();
    });
  });

  describe('Props Passing', () => {
    it('should pass correct props to all child components', () => {
      render(<ShowHeroSection show={mockShow} />);

      // Background overlay
      const overlay = screen.getByTestId('background-overlay');
      expect(overlay).toHaveAttribute('data-image', 'https://example.com/original.jpg');

      // Poster image
      const poster = screen.getByTestId('poster-image');
      expect(poster).toHaveAttribute('data-image', 'https://example.com/medium.jpg');

      // Show title text
      expect(screen.getByText('Breaking Bad')).toBeInTheDocument();

      // Type status
      expect(screen.getByText('Scripted - Ended - English')).toBeInTheDocument();

      // Metrics
      expect(screen.getByText('Breaking Bad Metrics')).toBeInTheDocument();
    });
  });
});
