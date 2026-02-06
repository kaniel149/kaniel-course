import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-brand-bg">
      <Navbar />
      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
}
