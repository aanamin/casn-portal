
import { createBrowserRouter } from "react-router-dom";

import HomePage from "../pages/HomePage";
import InstitutionPage from "../pages/InstitutionPage";
import InstitutionDetailPage from "../pages/InstitutionDetailPage";

import MainLayout from "../components/layout/MainLayout";

const router = createBrowserRouter([
    {
        element: <MainLayout />,
        children: [
            {
                path: "/",
                element: <HomePage />,
            },
            {
                path: "/instansi",
                element: <InstitutionPage />,
            },
            {
                path: "/instansi/:slug",
                element: <InstitutionDetailPage />,
            },
        ],
    },
]);

export default router;
