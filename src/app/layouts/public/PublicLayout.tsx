import { Outlet } from 'react-router-dom';
import { useTheme } from 'next-themes';

import PublicHeader from './PublicHeader';
import PublicFooter from './PublicFooter';

const PublicLayout = () => {
  const { theme } = useTheme();

  return (
    <>
      <PublicHeader />
      <Outlet />
      <PublicFooter theme={theme} />
    </>
  );
};

export default PublicLayout;
