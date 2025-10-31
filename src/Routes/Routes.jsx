import React from 'react';
import { createBrowserRouter} from "react-router";
import Root from '../pages/Root';
import Login from '../pages/Login/Login';
import Register from '../pages/Register/Register';
import AuthLayout from '../Layout/AuthLayout';

export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root
  },
  {
    path: "/auth",
    element:<AuthLayout></AuthLayout>,
    children:[
        {
            path:"/auth/login",
            element:<Login></Login>
        },
        {
            path:"/auth/register",
            element: <Register></Register>
        }
    ]
  }
]);