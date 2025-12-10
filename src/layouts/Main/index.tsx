import { Layout } from 'antd';
import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { Logo, ThemeSwitcher } from '~/components';

const MainLayout = () => {
  return (
    <Layout className="h-dvh bg-layout">
      <Layout.Header className="bg-background flex items-center justify-between">
        <Logo />
        <ThemeSwitcher />
      </Layout.Header>
      <Layout.Content>
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </Layout.Content>
    </Layout>
  );
};

export default MainLayout;
