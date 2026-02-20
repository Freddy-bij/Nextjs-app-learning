import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"]})

export const metadata: Metadata = {
  title: " Next App - share creation , Discover New  Launch",
  description: "next-appp is a platform for builsding projects efficiently",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.className} ${outfit.className} antialiased`}
      >
        <nav>next-app</nav>
        {children}
        <footer>next-app inc. All right reserved</footer>
      </body>
    </html>
  );
}
