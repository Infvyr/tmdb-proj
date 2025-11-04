import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../app/store';
import { setTheme, toggleTheme } from '../api/themeApi';

export const useTheme = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state: RootState) => state.theme.mode);

  const toggle = () => dispatch(toggleTheme());
  const set = (mode: 'light' | 'dark') => dispatch(setTheme(mode));

  return { theme, toggle, set };
};
