import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Ancient Technology Museum | Explore the Past",
  description: "Discover ancient innovations and technologies that shaped human civilization. Experience interactive exhibits, virtual tours, and educational resources.",
  keywords: "ancient technology, museum, artifacts, history, exhibits",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-charcoal-dark text-cream antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
