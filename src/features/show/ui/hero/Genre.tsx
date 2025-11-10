import { Badge, Flex } from '@radix-ui/themes';
import type { FC } from 'react';

type ComponentProps = {
  genres: string[];
};

export const Genres: FC<ComponentProps> = ({ genres }) => {
  return (
    <Flex gap="2" wrap="wrap">
      {genres.map((genre) => (
        <Badge key={genre} variant="surface" color="blue">
          {genre}
        </Badge>
      ))}
    </Flex>
  );
};
