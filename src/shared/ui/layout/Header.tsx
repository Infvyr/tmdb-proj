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
        backgroundColor: 'var(--color-header)',
        boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
      }}
    >
      <Flex>
        <img src="/vite.svg" width={32} height={32} />
      </Flex>
      <Flex flexBasis="2" flexGrow="1" justify="end">
        <nav>
          <ul style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <li>
              <Rlink asChild color="blue">
                <Link to={ROUTES.SHOWS}>Shows</Link>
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
    <Button aria-label="Toggle theme" onClick={toggle} variant="outline">
      {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
    </Button>
  );
};
