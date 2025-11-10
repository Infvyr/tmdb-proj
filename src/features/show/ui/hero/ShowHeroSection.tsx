import { Flex } from '@radix-ui/themes';
import type { Show } from '../../../../entities/Show';
import BackgroundOverlay from './BackgroundOverlay';
import { EndedDate, PremieredDate } from './Dates';
import { Genres } from './Genre';
import Metrics from './Metrics';
import PosterImage from './PosterImage';
import styles from './ShowHeroSection.module.css';
import ShowTitle from './ShowTitle';
import TypeStatus from './TypeStatus';

type ShowHeroSectionProps = {
  show: Show;
};

export const ShowHeroSection: React.FC<ShowHeroSectionProps> = ({ show }) => {
  return (
    <section className={styles.hero}>
      <BackgroundOverlay image={show.image?.original} name={show.name} />

      <div className={styles.heroContent}>
        <Flex gap="6" align="start" className={styles.heroFlex}>
          {show.image?.medium && <PosterImage image={show.image.medium} name={show.name} />}

          <Flex direction="column" gap="4" className={styles.infoContainer}>
            <>
              <ShowTitle name={show.name} />
              <TypeStatus type={show.type} status={show.status} language={show.language} />
            </>

            <Metrics show={show} />

            {(show.premiered || show.ended) && (
              <Flex gap={{ xs: '4', md: '6' }} className={styles.dates} wrap="wrap">
                {show.premiered && <PremieredDate date={show.premiered} />}
                {show.ended && <EndedDate date={show.ended} />}
              </Flex>
            )}

            {show.genres && show.genres.length > 0 && <Genres genres={show.genres} />}
          </Flex>
        </Flex>
      </div>
    </section>
  );
};
