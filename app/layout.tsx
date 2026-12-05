import type { ReactNode } from "react";
import ThemeProvider from "@/components/ThemeProvider";
import AppProviders from "@/src/context/AppProviders";
import "./globals.css";

type Props = {
  children: ReactNode;
};

export default function RootLayout({ children }: Props) {
  return (
    <html suppressHydrationWarning>
      <body className="min-h-screen">
        <ThemeProvider>
          <AppProviders>{children}</AppProviders>
        </ThemeProvider>
      </body>
    </html>
  );
}
