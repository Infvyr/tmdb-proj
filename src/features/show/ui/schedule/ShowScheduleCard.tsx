import { Card, Flex, Heading } from '@radix-ui/themes';
import type { Show } from '../../../../entities/Show';
import AirTime from './AirTime';
import DaysOfWeek from './DaysOfWeek';
import styles from './ShowScheduleCard.module.css';
import Timezone from './Timezone';

type ShowScheduleCardProps = {
  show: Show;
};

export const ShowScheduleCard: React.FC<ShowScheduleCardProps> = ({ show }) => {
  if (
    !show.schedule ||
    (!show.schedule.time && (!show.schedule.days || show.schedule.days.length === 0))
  ) {
    return null;
  }

  return (
    <section className={styles.scheduleSection}>
      <Heading size="5" mb="4">
        Schedule
      </Heading>

      <Card className={styles.scheduleCard}>
        <Flex direction="column" gap="4">
          {show.schedule.time && <AirTime time={show.schedule.time} />}

          {show.schedule.days && show.schedule.days.length > 0 && (
            <DaysOfWeek days={show.schedule.days} />
          )}

          {show.network?.country?.timezone && <Timezone timezone={show.network.country.timezone} />}
        </Flex>
      </Card>
    </section>
  );
};
