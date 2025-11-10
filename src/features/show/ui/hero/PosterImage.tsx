import type { FC } from 'react';
import styles from './ShowHeroSection.module.css';

type ComponentProps = {
  image: string;
  name: string;
};

const PosterImage: FC<ComponentProps> = ({ image, name }) => {
  return (
    <div className={styles.posterContainer}>
      <img src={image} alt={name} className={styles.poster} />
    </div>
  );
};

export default PosterImage;
