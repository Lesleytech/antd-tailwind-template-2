import './styles/global.css';

import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import { RootProvider } from '~/providers';

const App = lazy(() => import('~/App'));

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <BrowserRouter>
      <RootProvider>
        <Suspense fallback={null}>
          <App />
        </Suspense>
      </RootProvider>
    </BrowserRouter>
  </StrictMode>,
);
