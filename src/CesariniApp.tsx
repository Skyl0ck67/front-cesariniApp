import { RouterProvider } from 'react-router';
import { appRouter } from './router/app.route';

export const CesariniApp = () => {
  return <RouterProvider router={appRouter} />;
};
