import { Button } from '@radix-ui/themes';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../../../app/routes';
import styles from './BackButton.module.css';

const BackButton: React.FC = () => {
  return (
    <Link to={ROUTES.SHOWS} className={styles.backLink}>
      <Button variant="ghost" size="2">
        <ArrowLeft size={16} />
        Back to Shows
      </Button>
    </Link>
  );
};

export default BackButton;
