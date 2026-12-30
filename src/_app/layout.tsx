import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/widgets";
import { QueryAppProvider } from "@/shared/providers";
import { UserStoreHydrator } from "@/shared/providers/user-store-hydrator";
import { AppProvider } from "@/shared/providers/context";
import AlertBanner from "@/shared/ui/alertBanner/AlertBanner";
import { FullScreenLoader } from "@/shared/ui/fullscreenLoading/loading";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AppProvider>
 <QueryAppProvider>
          <UserStoreHydrator>
            <main>
              <Header />
              <AlertBanner/>
              <FullScreenLoader/>
              {children}
            </main>
          </UserStoreHydrator>
        </QueryAppProvider>
        </AppProvider>
       
      </body>
    </html>
  );
}
