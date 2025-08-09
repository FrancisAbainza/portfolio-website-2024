import { lazy, Suspense } from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';

import Root from './pages/Root.jsx';
import Home from './pages/Home.jsx';
const Resume = lazy(() => import('./pages/Resume.jsx'));
const Works = lazy(() => import('./pages/Works.jsx'));
const Error = lazy(() => import('./pages/Error.jsx'));

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    errorElement: <Suspense fallback={<p>Loading...</p>}><Error /></Suspense>,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: '/resume',
        element: <Suspense fallback={<p>Loading...</p>}><Resume /></Suspense>
      },
      {
        path: '/works',
        element: <Suspense fallback={<p>Loading...</p>}><Works /></Suspense>
      }
    ]
  }
]);

function App() {
  return <RouterProvider router={router} />
}

export default App
