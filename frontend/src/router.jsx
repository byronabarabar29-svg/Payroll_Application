import React from "react";
import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./assets/layout/RootLayout";
import ErrorBoundary from "./assets/ErrorBoundary";
import App from './App.jsx'
import Login from "./assets/pages/Login.jsx";
import Index from "./assets/pages/Index.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        element: <RootLayout />,
        children: [
          {
            path: "/",
            element: <Login />,
          },
          {
            path: '/admin/index',
            element: <Index/>
          }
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
