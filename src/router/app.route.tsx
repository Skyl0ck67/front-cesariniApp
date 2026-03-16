import { createBrowserRouter } from 'react-router';
import { AdminLayout } from '@/admin/layout/AdminLayout';
import { Dashboard } from '@/admin/pages/Dashboard';
import { FinderLayout } from '@/finder/layout/FinderLayout';

export const appRouter = createBrowserRouter([
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
    ],
  },
  {
    path: '/finder',
    element: <FinderLayout />,
  },
]);
