import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-bg-light dark:bg-bg-dark text-gray-900 dark:text-gray-100 transition-colors">
      <Header />
      <main className="flex-1 flex items-start justify-center px-4 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
