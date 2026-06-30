import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { RootLayout } from "./layout/RootLayout";
import { ExchangePage } from "../features/exchange/ExchangePage";
import { HistoryPage } from "../features/history/HistoryPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <ExchangePage /> },
      { path: "history", element: <HistoryPage /> },
    ],
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
