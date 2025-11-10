import { Card, Heading, ScrollArea } from '@radix-ui/themes';
import DOMPurify from 'dompurify';
import type { Show } from '../../../../entities/Show';
import styles from './ShowSummary.module.css';

type ShowSummaryProps = {
  show: Show;
};

export const ShowSummary: React.FC<ShowSummaryProps> = ({ show }) => {
  if (!show.summary) {
    return null;
  }

  const sanitizedHTML = DOMPurify.sanitize(show.summary);

  return (
    <section className={styles.summarySection}>
      <Heading size="5" mb="4">
        About
      </Heading>

      <Card className={styles.summaryCard}>
        <ScrollArea scrollbars="vertical" style={{ maxHeight: 300 }}>
          <article
            className={styles.summaryContent}
            dangerouslySetInnerHTML={{ __html: sanitizedHTML }}
          />
        </ScrollArea>
      </Card>
    </section>
  );
};
