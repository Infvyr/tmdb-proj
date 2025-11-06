import { Box, Text } from '@radix-ui/themes';
import { memo } from 'react';
import type { Show } from '../../../entities/Show';
import { formatDate } from '../../../lib/formatDate';

type ShowCardInfoProps = {
  show: Show;
};

const ShowCardInfo = memo(({ show }: ShowCardInfoProps) => {
  const premiered = show.premiered ? formatDate(show.premiered) : 'Unknown';
  const ended = show.ended ? formatDate(show.ended) : 'Ongoing';

  return (
    <Box style={{ marginBottom: '12px' }}>
      <Text as="div" size="2" color="gray">
        <strong>Premiered:</strong> {premiered}
      </Text>
      {show.ended && (
        <Text as="div" size="2" color="gray">
          <strong>Ended:</strong> {ended}
        </Text>
      )}
    </Box>
  );
});

ShowCardInfo.displayName = 'ShowCardInfo';

export default ShowCardInfo;
