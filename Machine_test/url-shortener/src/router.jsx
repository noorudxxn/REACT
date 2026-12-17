import { createBrowserRouter, Navigate } from "react-router-dom";

import Login from "./Login";0
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import RedirectPage from "./RedirectPage";

import { getCurrentUser } from "./storage";


function ProtectedRoute({ children }) {

    const user = getCurrentUser();

    return user ? children : <Navigate to="/" replace />;

}


const router = createBrowserRouter([

    {
        path: "/",
        element: <Login />
    },

    {
        path: "/register",
        element: <Signup />
    },

    {
        path: "/home",
        element: (
            <ProtectedRoute>
                <Dashboard />
            </ProtectedRoute>
        )
    },

    {
        path: "/:shortCode",
        element: <RedirectPage />
    }

]);


export default router;