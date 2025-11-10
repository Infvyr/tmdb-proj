import { Badge, Flex } from '@radix-ui/themes';
import type { FC } from 'react';
import styles from './ShowHeroSection.module.css';

type ComponentProps = {
  type?: string;
  status: string;
  language?: string;
};

const TypeStatus: FC<ComponentProps> = ({ type, status, language }) => {
  return (
    <Flex gap="2" className={styles.badgesContainer}>
      <Badge
        size="2"
        variant="solid"
        color={status === 'Ended' ? 'gray' : status === 'Running' ? 'green' : 'blue'}
      >
        {status}
      </Badge>
      {type && (
        <Badge size="2" variant="surface">
          {type}
        </Badge>
      )}
      {language && (
        <Badge size="2" variant="surface">
          {language}
        </Badge>
      )}
    </Flex>
  );
};

export default TypeStatus;
