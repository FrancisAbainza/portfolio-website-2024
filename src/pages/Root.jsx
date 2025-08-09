import { useEffect } from 'react';
import { useLocation, Outlet } from 'react-router-dom';
import MainNavigation from "../components/MainNavigation";

export default function Root() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <MainNavigation />
      <Outlet />
    </>
  );
}