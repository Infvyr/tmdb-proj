import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import Header from './Header';

export const Layout = () => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
      }}
    >
      <Header />
      <main
        style={{
          flex: 1,
          padding: '0 16px',
        }}
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
