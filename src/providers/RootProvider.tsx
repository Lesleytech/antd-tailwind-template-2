import type { FC, PropsWithChildren } from 'react';
import { Provider as StoreProvider } from 'react-redux';

import { AntdThemeProvider } from '~/providers';
import store from '~/store';

const RootProvider: FC<PropsWithChildren> = ({ children }) => {
  return (
    <>
      <StoreProvider store={store}>
        <AntdThemeProvider>{children}</AntdThemeProvider>
      </StoreProvider>
    </>
  );
};

export { RootProvider };
