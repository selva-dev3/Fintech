import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FinEdge | Modern Fintech Dashboard",
  description: "Manage your bank transactions, invoices, and taxes with ease.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="app-container">
          <Sidebar />
          <div className="main-wrapper">
            <Header />
            <main className="content">
              {children}
            </main>
          </div>
        </div>
        <style dangerouslySetInnerHTML={{ __html: `
          .app-container {
            display: flex;
            min-height: 100vh;
          }
          .main-wrapper {
            flex: 1;
            margin-left: auto;
            width: calc(100% - 260px);
            transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }
          /* This should handle the sidebar collapse logic in CSS if we were purely CSS, 
             but for now we'll stick to a fixed width or handle it via a shared state/class */
          .content {
            padding: 2rem;
            max-width: 1400px;
            margin: 0 auto;
          }
        `}} />
      </body>
    </html>
  );
}
