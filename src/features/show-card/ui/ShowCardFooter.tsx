import { Badge, Flex } from '@radix-ui/themes';
import { memo } from 'react';
import type { Show } from '../../../entities/Show';

type ShowCardFooterProps = {
  show: Show;
};

const ShowCardFooter = memo(({ show }: ShowCardFooterProps) => {
  const hasExternals = show.externals?.tvrage || show.externals?.thetvdb;

  if (!hasExternals) {
    return null;
  }

  return (
    <Flex
      gap="2"
      wrap="wrap"
      style={{
        marginTop: 'auto',
        paddingTop: '8px',
        borderTop: '1px solid var(--gray-a5)',
      }}
    >
      {show.externals?.tvrage && (
        <Badge color="blue" variant="outline" size="1">
          TVRage: {show.externals.tvrage}
        </Badge>
      )}
      {show.externals?.thetvdb && (
        <Badge color="violet" variant="outline" size="1">
          TheTVDB: {show.externals.thetvdb}
        </Badge>
      )}
    </Flex>
  );
});

ShowCardFooter.displayName = 'ShowCardFooter';

export default ShowCardFooter;
