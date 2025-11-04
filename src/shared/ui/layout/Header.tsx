import { Button, Flex, Link as Rlink } from '@radix-ui/themes';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../../app/routes';
import { useTheme } from '../../hooks/useThemeMode';

export default function Header() {
  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        columnGap: '2rem',
        padding: '0 16px',
        minHeight: '50px',
        backgroundColor: 'var(--accent-8)',
      }}
    >
      <Flex>
        <img src="/vite.svg" width={32} height={32} />
      </Flex>
      <Flex flexBasis="2" flexGrow="1" justify="end">
        <nav>
          <ul style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <li>
              <Rlink asChild style={{ color: 'var(--accent-2' }}>
                <Link to={ROUTES.PRODUCTS}>Products</Link>
              </Rlink>
            </li>
            <li>
              <Rlink asChild style={{ color: 'var(--accent-2' }}>
                <Link to={ROUTES.PRODUCT_DETAILS(123)}>Product</Link>
              </Rlink>
            </li>
            <li>
              <ThemeButton />
            </li>
          </ul>
        </nav>
      </Flex>
    </header>
  );
}

const ThemeButton = () => {
  const { theme, toggle } = useTheme();

  return (
    <Button aria-label="Toggle theme" onClick={toggle}>
      {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
    </Button>
  );
};
