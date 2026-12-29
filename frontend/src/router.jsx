import React from "react";
import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./assets/layout/RootLayout";
import ErrorBoundary from "./assets/pages/ErrorBoundary.jsx";
import App from './App.jsx'
import Login from "./assets/pages/Login.jsx";
import Index from "./assets/pages/admin/Index.jsx";
import AdminLayout from "./assets/layout/AdminLayout.jsx";
import Employees from "./assets/pages/admin/Employees.jsx";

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
        ],
      },
      {
        path : '/admin',
        element: <AdminLayout/>,
        children: [
          {
            path: '/admin/index',
            element: <Index/>
          },
          {
            path: '/admin/employees',
            element: <Employees/>
          }
        ]
      },
    ],
  },
  {
    path: "*",
    element: <ErrorBoundary />,
  },
]);

export default router;
