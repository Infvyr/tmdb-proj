import { Button, Container, Flex, Heading, Text } from '@radix-ui/themes';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../../../../app/routes';
import styles from './ShowNotAvailableView.module.css';

const ShowNotAvailableView: React.FC = () => {
  return (
    <Container size="3" className={styles.container}>
      <div className={styles.notFoundContainer}>
        <Flex direction="column" align="center" gap="4" className={styles.content}>
          <div className={styles.iconContainer}>
            <AlertCircle size={48} className={styles.icon} />
          </div>

          <Heading size="6" align="center">
            Show Not Found
          </Heading>

          <Text size="3" color="gray" align="center" className={styles.description}>
            We couldn't find the show you're looking for. It might be unavailable or the link might
            be incorrect.
          </Text>

          <Link to={ROUTES.SHOWS}>
            <Button size="3">
              <ArrowLeft size={16} />
              Back to Shows
            </Button>
          </Link>
        </Flex>
      </div>
    </Container>
  );
};

export default ShowNotAvailableView;
