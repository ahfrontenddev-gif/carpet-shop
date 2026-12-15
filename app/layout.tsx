import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Toaster } from "sonner";

import { createNextServerHelpers } from "@appwrite.io/react/server/next";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "قالی‌خانه | فروشگاه فرش ایرانی",
  description: "انتخابی از فرش‌های اصیل ایرانی برای خانه‌ای گرم و زیبا",
};

const appwrite = {
  endpoint: process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!,
  projectId: process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!,
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const helpers = createNextServerHelpers(appwrite);
  const session = await helpers.readSessionCookie();

  return (
    <html lang="fa" dir="rtl">
      <body>
          <Providers session={session}>
            <Header />
            <main>{children}</main>
            <Footer />
            <Toaster position="top-center" richColors />
          </Providers>
      </body>
    </html>
  );
}
