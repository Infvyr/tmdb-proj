import { Box, Card, Flex, Grid, Heading, Link, Text } from '@radix-ui/themes';
import { ExternalLink } from 'lucide-react';
import type { Show } from '../../../../entities/Show';
import styles from './ShowDetailsGrid.module.css';

type ShowDetailsGridProps = {
  show: Show;
};

const DetailItem: React.FC<{ label: string; value: React.ReactNode; isExternalLink?: boolean }> = ({
  label,
  value,
  isExternalLink = false,
}) => (
  <div className={styles.detailItem}>
    <Text size="1" color="gray" weight="medium">
      {label}
    </Text>
    <Text
      size="2"
      weight="medium"
      className={styles.detailValue}
      datatype={isExternalLink ? 'external' : ''}
    >
      {value || 'N/A'}
    </Text>
  </div>
);

export const ShowDetailsGrid: React.FC<ShowDetailsGridProps> = ({ show }) => {
  return (
    <section className={styles.detailsSection}>
      <Heading size="5" mb="4">
        Show Details
      </Heading>

      <Grid columns={{ xs: '2', sm: '3' }} gap="4">
        {show.status && (
          <Card>
            <DetailItem label="Status" value={show.status} />
          </Card>
        )}

        {show.type && (
          <Card>
            <DetailItem label="Type" value={show.type} />
          </Card>
        )}

        {show.language && (
          <Card>
            <DetailItem label="Language" value={show.language} />
          </Card>
        )}

        {show.runtime && (
          <Card>
            <DetailItem label="Runtime" value={`${show.runtime} minutes`} />
          </Card>
        )}

        {show.averageRuntime && (
          <Card>
            <DetailItem label="Average Runtime" value={`${show.averageRuntime} minutes`} />
          </Card>
        )}

        {show.rating.average && (
          <Card>
            <DetailItem
              label="Rating"
              value={<Box className={styles.rating}>★ {show.rating.average.toFixed(1)} / 10</Box>}
            />
          </Card>
        )}

        {show.network && (
          <Card>
            <DetailItem
              label="Network"
              value={
                <Flex direction="column" gap="1">
                  <span>{show.network.name}</span>
                  {show.network.country && (
                    <Text size="1" color="gray">
                      {show.network.country.name}
                    </Text>
                  )}
                </Flex>
              }
            />
          </Card>
        )}

        {show.weight && show.weight > 0 && (
          <Card>
            <DetailItem
              label="Popularity"
              value={<span className={styles.weight}>{show.weight}</span>}
            />
          </Card>
        )}

        {show.officialSite && (
          <Card>
            <DetailItem
              isExternalLink
              label="Official Site"
              value={
                <a
                  href={show.officialSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.externalLink}
                >
                  Visit
                  <ExternalLink size={14} />
                </a>
              }
            />
          </Card>
        )}

        {show.url && (
          <Card>
            <DetailItem
              isExternalLink
              label="TVMaze"
              value={
                <Link
                  href={show.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.externalLink}
                >
                  View Profile
                  <ExternalLink size={14} />
                </Link>
              }
            />
          </Card>
        )}
      </Grid>
    </section>
  );
};
