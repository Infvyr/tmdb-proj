import type { FC } from 'react';
import styles from './ShowHeroSection.module.css';

type ComponentProps = {
  image?: string;
  name: string;
};

const BackgroundOverlay: FC<ComponentProps> = ({ image, name }) => {
  return (
    <div className={styles.heroBackground}>
      {image && <img src={image} alt={name} className={styles.heroBackgroundImage} />}
      <div className={styles.heroOverlay} />
    </div>
  );
};

export default BackgroundOverlay;
