import { Flex, Text } from '@radix-ui/themes';
import { Clock } from 'lucide-react';
import type { FC } from 'react';
import styles from './ShowScheduleCard.module.css';

type ComponentProps = {
  time: string;
};

const AirTime: FC<ComponentProps> = ({ time }) => {
  return (
    <Flex align="center" gap="3">
      <Clock size={20} className={styles.icon} />
      <Flex align="center" gap="2">
        <Text size="1" color="gray" weight="medium">
          Air Time
        </Text>
        <Text size="3" weight="medium">
          {time}
        </Text>
      </Flex>
    </Flex>
  );
};

export default AirTime;
