import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../src/sass/main/style.scss';

import LandingPage from './pages/LandingPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx';
import Home from './pages/HomePage.jsx';
import Projects from './pages/ProjectsPage.jsx';
import About from './pages/AboutPage.jsx';
import Contact from './pages/ContactPage.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  { path: "/", element:<LandingPage /> },
  { path: "/home", element:<Home /> },
  { path: "/projects", element:<Projects /> },
  { path: "/about", element:<About /> },
  { path: "/contact", element:<Contact /> },
  { path: "*", element:<NotFoundPage /> },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
