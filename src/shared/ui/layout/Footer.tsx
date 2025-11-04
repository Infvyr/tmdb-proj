import { Link as Rlink } from '@radix-ui/themes';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../../app/routes';

export default function Footer() {
  return (
    <footer
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexWrap: 'wrap',
        columnGap: '2rem',
        padding: '0 16px',
        minHeight: '120px',
        backgroundColor: '#353535',
      }}
    >
      <ul style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <li>
          <Rlink asChild style={{ color: 'var(--accent-1' }}>
            <Link to={ROUTES.TERMS_AND_CONDITIONS}>Terms & conditions</Link>
          </Rlink>
        </li>
        <li>
          <Rlink asChild style={{ color: 'var(--accent-1' }}>
            <Link to={ROUTES.PRIVACY_POLICY}>Privacy policy</Link>
          </Rlink>
        </li>
      </ul>
    </footer>
  );
}
