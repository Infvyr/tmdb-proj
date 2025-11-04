import { Theme } from '@radix-ui/themes';
import { RouterProvider } from 'react-router-dom';
import { router } from './app/router.tsx';
import { useTheme } from './shared/hooks/useThemeMode.ts';

export default function App() {
  const { theme } = useTheme();

  return (
    <Theme
      accentColor="green"
      grayColor="gray"
      panelBackground="solid"
      scaling="100%"
      radius="full"
      appearance={theme}
    >
      <RouterProvider router={router} />
    </Theme>
  );
}
