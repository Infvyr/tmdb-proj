import { Card } from '@radix-ui/themes';
import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../../app/routes';
import type { Show } from '../../../entities/Show';
import ShowCardFooter from './ShowCardFooter';
import ShowCardGenres from './ShowCardGenres';
import ShowCardHeader from './ShowCardHeader';
import ShowCardImage from './ShowCardImage';
import ShowCardInfo from './ShowCardInfo';

type ShowCardProps = {
  show: Show;
};

const ShowCard = memo(({ show }: ShowCardProps) => {
  return (
    <Link to={ROUTES.SHOW_DETAILS(show.id)} style={{ textDecoration: 'none' }}>
      <Card
        size="2"
        style={{
          cursor: 'pointer',
          height: '100%',
          transition: 'all 0.3s ease',
          display: 'flex',
          flexDirection: 'column',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-8px)';
          e.currentTarget.style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'var(--shadow-1)';
        }}
      >
        <ShowCardImage show={show} />
        <ShowCardHeader show={show} />
        <ShowCardGenres show={show} />
        <ShowCardInfo show={show} />
        <ShowCardFooter show={show} />
      </Card>
    </Link>
  );
});

ShowCard.displayName = 'ShowCard';

export default ShowCard;
