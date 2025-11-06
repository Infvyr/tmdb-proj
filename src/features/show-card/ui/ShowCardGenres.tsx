import { Badge, Flex } from '@radix-ui/themes';
import { memo } from 'react';
import type { Show } from '../../../entities/Show';

type ShowCardGenresProps = {
  show: Show;
};

const ShowCardGenres = memo(({ show }: ShowCardGenresProps) => {
  const genres = show.genres || [];

  if (genres.length === 0) {
    return null;
  }

  return (
    <Flex gap="1" wrap="wrap" style={{ marginBottom: '12px' }}>
      {genres.slice(0, 3).map((genre) => (
        <Badge key={genre} color="green" variant="outline" size="2">
          {genre}
        </Badge>
      ))}
      {genres.length > 3 && (
        <Badge color="green" variant="outline" size="2">
          +{genres.length - 3}
        </Badge>
      )}
    </Flex>
  );
});

ShowCardGenres.displayName = 'ShowCardGenres';

export default ShowCardGenres;
