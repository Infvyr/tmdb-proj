import { Heading } from '@radix-ui/themes';
import type { FC } from 'react';
import styles from './ShowHeroSection.module.css';

type ComponentProps = {
  name: string;
};

const ShowTitle: FC<ComponentProps> = ({ name }) => {
  return (
    <Heading size="8" className={styles.title}>
      {name}
    </Heading>
  );
};

export default ShowTitle;
