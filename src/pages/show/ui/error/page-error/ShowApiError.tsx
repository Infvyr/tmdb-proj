import { Button, Container, Flex } from '@radix-ui/themes';
import { AlertCircle, ArrowLeft, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../../../../app/routes';
import styles from './ShowApiError.module.css';

type ShowApiErrorProps = {
  isFetching: boolean;
  onRefetch: () => void;
  errorMessage: string;
};

const ShowApiError: React.FC<ShowApiErrorProps> = ({ isFetching, onRefetch, errorMessage }) => {
  return (
    <Container size="3" className={styles.container}>
      <div className={styles.errorContainer}>
        <Flex align="center" gap="3" className={styles.errorHeader}>
          <AlertCircle size={24} />
          <h1 className={styles.errorTitle}>Unable to Load Show</h1>
        </Flex>
        <p className={styles.errorDescription}>An error occurred while retrieving the show data.</p>
        <p className={styles.errorDetails}>Details: {errorMessage}</p>
        <Flex gap="2" className={styles.errorActions}>
          <Button onClick={onRefetch} disabled={isFetching} size="2">
            <RefreshCw size={16} />
            {isFetching ? 'Retrying...' : 'Retry'}
          </Button>
          <Link to={ROUTES.SHOWS}>
            <Button variant="outline" size="2">
              <ArrowLeft size={16} />
              Back to Shows
            </Button>
          </Link>
        </Flex>
      </div>
    </Container>
  );
};

export default ShowApiError;
