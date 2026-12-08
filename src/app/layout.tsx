import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ToastProvider } from "@/components/ui/toast-provider/toast-provider";
import { ThemeFavicon } from "@/components/brand/theme-favicon/theme-favicon";
import { fontClasses } from "@/styles/fonts";

import "./globals.scss";

export const metadata: Metadata = {
  title: {
    default: "NexBikes",
    template: "%s | NexBikes",
  },
  description: "Know your bike before it lets you down.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link id="nexbikes-theme-favicon" rel="icon" href="/favicons/admin-light.png" type="image/png" />
      </head>
      <body className={fontClasses.interface}>
        <ThemeFavicon />
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
