import { Badge, Flex, Heading } from '@radix-ui/themes';
import { memo } from 'react';
import type { Show } from '../../../entities/Show';

type ShowCardHeaderProps = {
  show: Show;
};

const getStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case 'running':
      return 'green';
    default:
      return 'gray';
  }
};

const ShowCardHeader = memo(({ show }: ShowCardHeaderProps) => {
  return (
    <>
      <Heading
        as="h3"
        color="blue"
        size="4"
        style={{
          marginBottom: '8px',
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          wordBreak: 'break-word',
        }}
      >
        {show.name}
      </Heading>

      <Flex gap="2" style={{ marginBottom: '12px' }} wrap="wrap">
        <Badge
          color={getStatusColor(show.status)}
          variant="soft"
          size="2"
          style={{ width: 'fit-content' }}
        >
          {show.status || 'Unknown'}
        </Badge>
      </Flex>
    </>
  );
});

ShowCardHeader.displayName = 'ShowCardHeader';

export default ShowCardHeader;
