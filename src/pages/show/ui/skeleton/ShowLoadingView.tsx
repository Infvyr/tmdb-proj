import { Container, Flex } from '@radix-ui/themes';
import styles from './ShowLoadingView.module.css';

const ShowLoadingView: React.FC = () => {
  return (
    <Container size="3" className={styles.container}>
      <div className={styles.loadingWrapper}>
        <div className={styles.skeletonBackButton} />

        <div className={styles.heroSkeleton}>
          <Flex gap="6" align="start" style={{ width: '100%' }}>
            <div className={styles.posterSkeletonBox} />
            <Flex direction="column" gap="4" style={{ flex: 1, width: '100%' }}>
              <div className={styles.titleSkeleton} />
              <div className={styles.badgesSkeleton} />
              <div className={styles.metricsSkeleton}>
                <div className={styles.skeletonLine} />
                <div className={styles.skeletonLine} />
                <div className={styles.skeletonLine} />
              </div>
            </Flex>
          </Flex>
        </div>

        <div className={styles.skeletonSection}>
          <div className={styles.skeletonTitle} />
          <div className={styles.skeletonContent} />
          <div className={styles.skeletonContent} />
        </div>

        <div className={styles.skeletonSection}>
          <div className={styles.skeletonTitle} />
          <div className={styles.skeletonContent} />
        </div>
      </div>
    </Container>
  );
};

export default ShowLoadingView;
