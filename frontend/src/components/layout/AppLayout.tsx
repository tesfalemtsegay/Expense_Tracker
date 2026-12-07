import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { AddTransactionModal } from '../transactions/AddTransactionModal';

export function AppLayout() {
  return (
    <div className="flex min-h-screen min-w-0 overflow-x-clip">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar />
        <main className="flex-1 px-3 py-4 sm:p-4 md:p-6">
          <Outlet />
        </main>
      </div>
      <AddTransactionModal />
    </div>
  );
}
