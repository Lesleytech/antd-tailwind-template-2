import { App as AntApp } from 'antd';

import { AppRouter } from '~/routing/Router';

const App = () => {
  return (
    <AntApp className="bg-background min-h-dvh">
      <AppRouter />
    </AntApp>
  );
};

export default App;
