import { AspectRatio } from '@radix-ui/themes';
import { memo } from 'react';
import type { Show } from '../../../entities/Show';

type ShowCardImageProps = {
  show: Show;
};

const ShowCardImage = memo(({ show }: ShowCardImageProps) => {
  const imageUrl = show.image?.medium || 'https://placehold.co/210x295?text=No+Image';

  return (
    <AspectRatio
      ratio={3 / 4}
      style={{
        marginBottom: '12px',
        overflow: 'hidden',
        borderRadius: '6px',
      }}
    >
      <img
        src={imageUrl}
        alt={show.name}
        style={{
          // objectFit: 'cover',
          width: '100%',
          height: '100%',
          transition: 'transform 0.3s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
        }}
      />
    </AspectRatio>
  );
});

ShowCardImage.displayName = 'ShowCardImage';

export default ShowCardImage;
