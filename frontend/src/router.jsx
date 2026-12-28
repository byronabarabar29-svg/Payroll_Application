import React from "react";
import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./assets/layout/RootLayout";
import ErrorBoundary from "./assets/ErrorBoundary";
import Index from "./assets/pages/Index";
import App from './App.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        element: <RootLayout />,
        children: [
          {
            path: "/index",
            element: <Index />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <ErrorBoundary />,
  },
]);

export default router;
