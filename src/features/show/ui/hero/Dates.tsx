import { Flex, Text } from '@radix-ui/themes';
import type { FC } from 'react';

type ComponentProps = {
  date: string;
};

export const PremieredDate: FC<ComponentProps> = ({ date }) => {
  return (
    <Flex gap="2" align="center">
      <Text size="2">Premiered</Text>
      <Text size="2" weight="bold">
        {new Date(date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </Text>
    </Flex>
  );
};

export const EndedDate: FC<ComponentProps> = ({ date }) => {
  return (
    <Flex gap="2" align="center">
      <Text size="2">Ended</Text>
      <Text size="2" weight="bold">
        {new Date(date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </Text>
    </Flex>
  );
};
