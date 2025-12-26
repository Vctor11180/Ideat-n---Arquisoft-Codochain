import { ReactNode } from 'react';
import Sidebar from './Sidebar';
import MobileMenu from './MobileMenu';

interface LayoutProps {
  children: ReactNode;
  profile: 'vendedor' | 'comprador';
  currentPage: string;
}

export default function Layout({ children, profile, currentPage }: LayoutProps) {
  return (
    <div className="flex min-h-screen w-full flex-row overflow-hidden">
      <MobileMenu />
      <Sidebar profile={profile} currentPage={currentPage} />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

