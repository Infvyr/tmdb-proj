import { Text } from '@radix-ui/themes';
import type { FC } from 'react';
import styles from './ShowScheduleCard.module.css';

type ComponentProps = {
  timezone: string;
};

const Timezone: FC<ComponentProps> = ({ timezone }) => {
  const formattedTimezone = timezone.replace(/_/g, ' ');

  return (
    <div className={styles.timezoneInfo}>
      <Text size="1" color="gray">
        Timezone: <span className={styles.timezone}>{formattedTimezone}</span>
      </Text>
    </div>
  );
};

export default Timezone;
