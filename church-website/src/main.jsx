import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';

import Layout from './components/Layout';
import Home from './pages/Home.jsx';
import AboutPage from './pages/About.jsx';
import EventsPage from './pages/EventsPage.jsx';
import DonationPage from './pages/DonationPage.jsx';
import PlanVisit from './pages/PlanVisit.jsx';
import SermonsPage from './pages/SermonsPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <AboutPage /> },
      { path: "events", element: <EventsPage /> },
      { path: "donation", element: <DonationPage /> },
      { path: "plan-visit", element: <PlanVisit /> },
      { path: "sermons", element: <SermonsPage /> },
      { path: "gallery", element: <GalleryPage /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);