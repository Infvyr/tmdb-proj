import { Flex, Text } from '@radix-ui/themes';
import type { FC } from 'react';
import type { Show } from '../../../../entities/Show';
import styles from './ShowHeroSection.module.css';

type ComponentProps = {
  show: Show;
};

const Metrics: FC<ComponentProps> = ({ show }) => {
  return (
    <Flex gap="6" wrap="wrap" className={styles.metrics}>
      {show.rating?.average && (
        <div className={styles.metric}>
          <Text size="2" weight="bold" color="yellow">
            ★ {show.rating.average.toFixed(1)} / 10
          </Text>
        </div>
      )}

      {show.runtime && (
        <div className={styles.metric}>
          <Text size="2">
            <span className={styles.label}>Runtime:</span> {show.runtime} min
          </Text>
        </div>
      )}

      {show.network && (
        <div className={styles.metric}>
          <Text size="2">
            <span className={styles.label}>Network:</span> {show.network.name}
          </Text>
        </div>
      )}
    </Flex>
  );
};

export default Metrics;
