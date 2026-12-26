import type { Metadata } from "next";
import { Geist_Mono, Sour_Gummy } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Navigator from "@/components/Navigator";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const geistSour = Sour_Gummy({
  variable: "--font-sour",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mehan",
  description: "A book of me",
  icons: {
    icon: "/mehan.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSour.variable} ${geistMono.variable} antialiased`}
      >
        <div className="min-h-screen w-full flex justify-center font-sour text-lg overflow-x-hidden">
          <div className="w-full md:w-4/5 max-w-5xl flex flex-col justify-between gap-6 p-4 sm:p-6 pt-6 sm:pt-10">
            <div className="flex flex-col gap-6 w-full flex-1">
              <Navigator />
              <main className="w-full flex-1">{children}</main>
            </div>
            <footer className="w-full pt-2">
              <Footer />
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
