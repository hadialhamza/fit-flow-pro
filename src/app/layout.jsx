import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import ToastProvider from "@/components/providers/ToastProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import QueryProvider from "@/components/providers/QueryProvider";
import { SocketProvider } from "@/components/providers/SocketProvider";
import GoToTop from "@/components/ui/GoToTop";
import GoogleAuthProvider from "@/components/providers/GoogleAuthProvider";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

export const metadata = {
  title: {
    template: "%s | FitFlow Pro",
    default: "FitFlow Pro — Train Smarter, Track Better, Transform Faster",
  },
  description:
    "FitFlow Pro is your ultimate health ecosystem, combining intelligent tracking with data-driven insights.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body
        className={`${outfit.variable} ${dmSans.variable} antialiased font-body min-h-screen bg-background text-foreground flex flex-col`}
      >
        <QueryProvider>
          <ThemeProvider>
            <GoogleAuthProvider>
              <SocketProvider>
                {children}
                <ToastProvider />
                <GoToTop />
              </SocketProvider>
            </GoogleAuthProvider>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
