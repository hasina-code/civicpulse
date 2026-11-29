import type { Metadata } from "next";
import type { ReactNode } from "react";
import { QueryProvider } from "../client/providers/QueryProvider";
import { SessionProvider } from "../client/providers/SessionProvider";
import { ThemeProvider } from "../client/providers/ThemeProvider";
import { ToastProvider } from "../client/providers/ToastProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "https://civicpulse-eight-jade.vercel.app",
  ),
  title: {
    default: "CivicPulse",
    template: "%s | CivicPulse",
  },
  description: "A smarter way to report and resolve city infrastructure issues.",
  icons: {
    icon: "/images/Logo.png",
    apple: "/images/Logo.png",
  },
  openGraph: {
    type: "website",
    title: "CivicPulse",
    description: "A smarter way to report and resolve city infrastructure issues.",
    siteName: "CivicPulse",
    images: [
      {
        url: "/images/Logo.png",
        width: 512,
        height: 512,
        alt: "CivicPulse",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "CivicPulse",
    description: "A smarter way to report and resolve city infrastructure issues.",
    images: ["/images/Logo.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <SessionProvider>
            <QueryProvider>
              <ToastProvider>{children}</ToastProvider>
            </QueryProvider>
          </SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
