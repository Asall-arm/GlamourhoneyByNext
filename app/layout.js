import BootstrapClient from "@/component/libraries/Bootstrap";
import Toastify from "@/component/libraries/Toastify";

import "./globals.css";
import Header from "@/component/layout/Headers";
import Footer from "@/component/layout/Footer";
import Nprogress from "@/component/libraries/Nprogress";

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Nprogress>
        <Header />
        {children}
        <Footer />
        <BootstrapClient />
        <Toastify /></Nprogress>
      </body>
    </html>
  );
}
