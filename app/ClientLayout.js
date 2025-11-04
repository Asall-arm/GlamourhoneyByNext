"use client";

import BootstrapClient from "@/component/libraries/Bootstrap";
import Toastify from "@/component/libraries/Toastify";
import Navbar from "@/component/layout/Navbar";
import Footer from "@/component/layout/Footer";
import Nprogress from "@/component/libraries/Nprogress";
import { AuthProvider } from "@/context/AuthContext";
import Providers from "@/redux/Provider";

export default function ClientLayout({ children }) {
  return (
    <AuthProvider>
      <Providers>
        <Nprogress>
          <Navbar />
          {children}
          <Footer />
          <BootstrapClient />
          <Toastify />
        </Nprogress>
      </Providers>
    </AuthProvider>
  );
}
