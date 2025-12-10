import { Segmented } from 'antd';
import { useDispatch } from 'react-redux';

import { useColorMode } from '~/hooks';
import { ColorMode } from '~/lib/types/colorMode';
import { uiActions } from '~/store/slices/ui';

const ThemeSwitcher = () => {
  const { colorMode } = useColorMode();

  const dispatch = useDispatch();

  const handleChange = (value: ColorMode) => {
    dispatch(uiActions.setColorMode(value));
  };

  return (
    <Segmented
      value={colorMode}
      onChange={handleChange}
      options={[
        { label: 'Light', value: 'light' },
        { label: 'Dark', value: 'dark' },
        {
          label: 'System',
          value: 'system',
        },
      ]}
    />
  );
};

export { ThemeSwitcher };
