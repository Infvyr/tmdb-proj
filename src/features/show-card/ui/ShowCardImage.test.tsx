import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Show } from '../../../entities/Show';
import ShowCardImage from './ShowCardImage';

// Mock Radix UI AspectRatio
vi.mock('@radix-ui/themes', () => ({
  AspectRatio: ({ children, ratio, style }: any) => (
    <div data-testid="aspect-ratio" data-ratio={ratio} style={style}>
      {children}
    </div>
  ),
}));

describe('ShowCardImage Component', () => {
  describe('Image Rendering', () => {
    it('should render image with show name as alt text', () => {
      const show: Show = {
        id: 1,
        name: 'Breaking Bad',
        genres: [],
        status: 'Ended',
        rating: { average: 9.5 },
        image: {
          medium: 'https://example.com/image.jpg',
          original: 'https://example.com/image-original.jpg',
        },
      };

      render(<ShowCardImage show={show} />);

      const img = screen.getByAltText('Breaking Bad') as HTMLImageElement;
      expect(img).toBeInTheDocument();
      expect(img.src).toBe('https://example.com/image.jpg');
    });

    it('should use show image URL when available', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        image: {
          medium: 'https://example.com/custom.jpg',
          original: 'https://example.com/original.jpg',
        },
      };

      render(<ShowCardImage show={show} />);

      const img = screen.getByAltText('Test Show') as HTMLImageElement;
      expect(img.src).toBe('https://example.com/custom.jpg');
    });

    it('should use placeholder when show has no image', () => {
      const show: Show = {
        id: 1,
        name: 'No Image Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
      };

      render(<ShowCardImage show={show} />);

      const img = screen.getByAltText('No Image Show') as HTMLImageElement;
      expect(img.src).toContain('placehold.co');
    });

    it('should use placeholder when image is null', () => {
      const show: Show = {
        id: 1,
        name: 'Null Image Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        image: null,
      };

      render(<ShowCardImage show={show} />);

      const img = screen.getByAltText('Null Image Show') as HTMLImageElement;
      expect(img.src).toContain('placehold.co');
    });

    it('should use placeholder when medium image is missing', () => {
      const show: Show = {
        id: 1,
        name: 'Missing Medium Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        image: {
          medium: '',
          original: 'https://example.com/original.jpg',
        },
      };

      render(<ShowCardImage show={show} />);

      const img = screen.getByAltText('Missing Medium Show') as HTMLImageElement;
      expect(img.src).toContain('placehold.co');
    });
  });

  describe('AspectRatio', () => {
    it('should render with 3/4 aspect ratio', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        image: {
          medium: 'https://example.com/image.jpg',
          original: 'https://example.com/image-original.jpg',
        },
      };

      render(<ShowCardImage show={show} />);

      const aspectRatio = screen.getByTestId('aspect-ratio');
      expect(aspectRatio).toHaveAttribute('data-ratio', '0.75');
    });
  });

  describe('Image Styling', () => {
    it('should have correct image dimensions', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        image: {
          medium: 'https://example.com/image.jpg',
          original: 'https://example.com/image-original.jpg',
        },
      };

      render(<ShowCardImage show={show} />);

      const img = screen.getByAltText('Test Show') as HTMLImageElement;
      expect(img.style.width).toBe('100%');
      expect(img.style.height).toBe('100%');
    });

    it('should have transition style on image', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        image: {
          medium: 'https://example.com/image.jpg',
          original: 'https://example.com/image-original.jpg',
        },
      };

      render(<ShowCardImage show={show} />);

      const img = screen.getByAltText('Test Show') as HTMLImageElement;
      expect(img.style.transition).toBe('transform 0.3s ease');
    });
  });

  describe('Hover Interactions', () => {
    it('should scale up on mouse enter', async () => {
      const user = userEvent.setup();
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        image: {
          medium: 'https://example.com/image.jpg',
          original: 'https://example.com/image-original.jpg',
        },
      };

      render(<ShowCardImage show={show} />);

      const img = screen.getByAltText('Test Show') as HTMLImageElement;
      await user.hover(img);

      expect(img.style.transform).toBe('scale(1.05)');
    });

    it('should return to original scale on mouse leave', async () => {
      const user = userEvent.setup();
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        image: {
          medium: 'https://example.com/image.jpg',
          original: 'https://example.com/image-original.jpg',
        },
      };

      render(<ShowCardImage show={show} />);

      const img = screen.getByAltText('Test Show') as HTMLImageElement;

      await user.hover(img);
      expect(img.style.transform).toBe('scale(1.05)');

      await user.unhover(img);
      expect(img.style.transform).toBe('scale(1)');
    });

    it('should handle multiple hover/unhover cycles', async () => {
      const user = userEvent.setup();
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        image: {
          medium: 'https://example.com/image.jpg',
          original: 'https://example.com/image-original.jpg',
        },
      };

      render(<ShowCardImage show={show} />);

      const img = screen.getByAltText('Test Show') as HTMLImageElement;

      for (let i = 0; i < 3; i++) {
        await user.hover(img);
        expect(img.style.transform).toBe('scale(1.05)');

        await user.unhover(img);
        expect(img.style.transform).toBe('scale(1)');
      }
    });
  });

  describe('Component Structure', () => {
    it('should have correct display name', () => {
      expect(ShowCardImage.displayName).toBe('ShowCardImage');
    });

    it('should be memoized', () => {
      expect(ShowCardImage).toHaveProperty('$$typeof');
    });
  });

  describe('Different Show Names', () => {
    it('should use correct alt text for different shows', () => {
      const shows = [
        { name: 'Show 1', id: 1 },
        { name: 'Show 2', id: 2 },
        { name: 'Show with Special Characters !@#$%', id: 3 },
      ];

      shows.forEach((show) => {
        const { unmount } = render(
          <ShowCardImage
            show={{
              ...show,
              genres: [],
              status: 'Running',
              rating: { average: 8 },
              image: {
                medium: 'https://example.com/image.jpg',
                original: 'https://example.com/image-original.jpg',
              },
            }}
          />
        );

        expect(screen.getByAltText(show.name)).toBeInTheDocument();
        unmount();
      });
    });
  });

  describe('Image URLs', () => {
    it('should handle HTTPS URLs', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        image: {
          medium: 'https://secure.example.com/image.jpg',
          original: 'https://secure.example.com/image-original.jpg',
        },
      };

      render(<ShowCardImage show={show} />);

      const img = screen.getByAltText('Test Show') as HTMLImageElement;
      expect(img.src).toContain('https://');
    });

    it('should handle URLs with query parameters', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        image: {
          medium: 'https://example.com/image.jpg?size=medium&quality=high',
          original: 'https://example.com/image-original.jpg',
        },
      };

      render(<ShowCardImage show={show} />);

      const img = screen.getByAltText('Test Show') as HTMLImageElement;
      expect(img.src).toContain('?size=medium&quality=high');
    });
  });

  describe('Container Styling', () => {
    it('should apply margin bottom style', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        image: {
          medium: 'https://example.com/image.jpg',
          original: 'https://example.com/image-original.jpg',
        },
      };

      render(<ShowCardImage show={show} />);

      const container = screen.getByTestId('aspect-ratio');
      expect(container.style.marginBottom).toBe('12px');
    });

    it('should have overflow hidden', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        image: {
          medium: 'https://example.com/image.jpg',
          original: 'https://example.com/image-original.jpg',
        },
      };

      render(<ShowCardImage show={show} />);

      const container = screen.getByTestId('aspect-ratio');
      expect(container.style.overflow).toBe('hidden');
    });

    it('should have border radius', () => {
      const show: Show = {
        id: 1,
        name: 'Test Show',
        genres: [],
        status: 'Running',
        rating: { average: 8 },
        image: {
          medium: 'https://example.com/image.jpg',
          original: 'https://example.com/image-original.jpg',
        },
      };

      render(<ShowCardImage show={show} />);

      const container = screen.getByTestId('aspect-ratio');
      expect(container.style.borderRadius).toBe('6px');
    });
  });
});
