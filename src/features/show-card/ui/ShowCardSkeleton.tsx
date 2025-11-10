import { AspectRatio, Box, Card, Flex, Heading, Skeleton } from '@radix-ui/themes';
import { memo } from 'react';

const ShowCardSkeleton = memo(() => {
  return (
    <Card
      size="2"
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Image Skeleton */}
      <AspectRatio
        ratio={3 / 4}
        style={{
          marginBottom: '12px',
          overflow: 'hidden',
          borderRadius: '6px',
        }}
      >
        <Skeleton loading width="100%" height="100%" />
      </AspectRatio>

      {/* Title Skeleton */}
      <Heading
        as="h3"
        size="4"
        style={{
          marginBottom: '8px',
        }}
      >
        <Skeleton loading width="80%" />
      </Heading>

      {/* Status Badge Skeleton */}
      <Flex gap="2" style={{ marginBottom: '12px' }} wrap="wrap">
        <Skeleton loading width="80px" height="24px" />
      </Flex>

      {/* Genres Skeleton */}
      <Flex gap="1" wrap="wrap" style={{ marginBottom: '12px' }}>
        {[...Array(3)].map((_, idx) => (
          <Skeleton key={idx} loading width="60px" height="20px" />
        ))}
      </Flex>

      {/* Info Skeleton */}
      <Box style={{ marginBottom: '12px' }}>
        <Box style={{ marginBottom: '6px' }}>
          <Skeleton loading width="150px" height="16px" />
        </Box>
        <Skeleton loading width="150px" height="16px" />
      </Box>

      {/* Footer Skeleton */}
      <Flex
        gap="2"
        wrap="wrap"
        style={{
          marginTop: 'auto',
          paddingTop: '8px',
          borderTop: '1px solid var(--gray-a5)',
        }}
      >
        <Skeleton loading width="100px" height="20px" />
        <Skeleton loading width="100px" height="20px" />
      </Flex>
    </Card>
  );
});

ShowCardSkeleton.displayName = 'ShowCardSkeleton';

export default ShowCardSkeleton;
