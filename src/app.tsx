import { Button, Theme } from '@radix-ui/themes';
import { useEffect, useState, useTransition } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './app/router.tsx';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark' | 'inherit' | undefined>(undefined);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;

    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      console.log(prefersDark);
      setTheme(prefersDark ? 'dark' : 'light');
    }

    setIsHydrated(true);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');

    if (!savedTheme) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = (e: MediaQueryListEvent) => {
        setTheme(e.matches ? 'dark' : 'light');
      };

      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, []);

  const toggleTheme = () => {
    startTransition(() => {
      setTheme((prevTheme) => {
        const newTheme = prevTheme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', newTheme);
        return newTheme;
      });
    });
  };

  if (!isHydrated) {
    return null;
  }

  return (
    <Theme
      accentColor="green"
      grayColor="gray"
      panelBackground="solid"
      scaling="100%"
      radius="full"
      appearance={theme}
    >
      <Button disabled={isPending} onClick={toggleTheme}>
        {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
      </Button>
      <RouterProvider router={router} />
    </Theme>
  );
}
