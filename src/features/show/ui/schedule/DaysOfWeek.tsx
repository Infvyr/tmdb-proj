import { Badge, Flex, Text } from '@radix-ui/themes';
import { Calendar } from 'lucide-react';
import type { FC } from 'react';
import styles from './ShowScheduleCard.module.css';

type ComponentProps = {
  days: string[];
};

const DaysOfWeek: FC<ComponentProps> = ({ days }) => {
  return (
    <Flex direction="column" gap="2">
      <Flex align="center" gap="2">
        <Calendar size={20} className={styles.icon} />
        <Text size="1" color="gray" weight="medium">
          Days
        </Text>
      </Flex>
      <Flex gap="2" wrap="wrap" className={styles.daysContainer}>
        {days.map((day) => (
          <Badge key={day} variant="outline" color="green">
            {day}
          </Badge>
        ))}
      </Flex>
    </Flex>
  );
};

export default DaysOfWeek;
