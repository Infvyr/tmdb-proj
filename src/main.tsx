import { Theme } from '@radix-ui/themes';
// import '@radix-ui/themes/styles.css';
import '@radix-ui/themes/components.css';
import '@radix-ui/themes/tokens/base.css';
import '@radix-ui/themes/tokens/colors/gray.css';
import '@radix-ui/themes/tokens/colors/mint.css';
import '@radix-ui/themes/utilities.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import { router } from './app/router.tsx';
import { store } from './app/store.ts';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <Theme
        accentColor="mint"
        grayColor="gray"
        panelBackground="solid"
        scaling="100%"
        radius="full"
        // appearance={}
      >
        <RouterProvider router={router} />
      </Theme>
    </Provider>
  </StrictMode>
);
