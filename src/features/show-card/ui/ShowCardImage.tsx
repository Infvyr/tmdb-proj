import { Box } from '@radix-ui/themes';
import { memo } from 'react';
import type { Show } from '../../../entities/Show';

type ShowCardImageProps = {
  show: Show;
};

const ShowCardImage = memo(({ show }: ShowCardImageProps) => {
  const imageUrl = show.image?.medium || 'https://placehold.co/210x295?text=No+Image';

  return (
    <Box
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
          width: '100%',
          height: 'auto',
          aspectRatio: '210 / 295',
          objectFit: 'cover',
          transition: 'transform 0.3s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
        }}
      />
    </Box>
  );
});

ShowCardImage.displayName = 'ShowCardImage';

export default ShowCardImage;
