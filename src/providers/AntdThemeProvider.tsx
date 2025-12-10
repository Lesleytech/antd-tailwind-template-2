import { StyleProvider } from '@ant-design/cssinjs';
import { ConfigProvider, theme, ThemeConfig } from 'antd';
import { FC, PropsWithChildren, useLayoutEffect } from 'react';

import { useColorMode } from '~/hooks';
import { darkToken, defaultToken, lightToken } from '~/theme';
import { getComponentsThemeConfig } from '~/theme/components';

const AntdThemeProvider: FC<PropsWithChildren> = ({ children }) => {
  const { resolvedColorMode, isLightMode } = useColorMode();

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = resolvedColorMode;
  }, [resolvedColorMode]);

  const token: ThemeConfig['token'] = {
    ...defaultToken,
    ...(isLightMode ? lightToken : darkToken),
  };

  return (
    <StyleProvider layer>
      <ConfigProvider
        wave={{ disabled: true }}
        theme={{
          zeroRuntime: true,
          algorithm: isLightMode ? theme.defaultAlgorithm : theme.darkAlgorithm,
          token,
          components: getComponentsThemeConfig(),
        }}>
        {children}
      </ConfigProvider>
    </StyleProvider>
  );
};

export { AntdThemeProvider };
