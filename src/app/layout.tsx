import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {ClerkProvider} from "@clerk/nextjs";


export const metadata: Metadata = {
  title:{
    template: "%s - Fashila online store",
    default: "Fashila online store"
  },
  description: "Fashila is an online store for fashion products, offering a wide range of clothing, accessories, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
      <body className="font-poppins antialiased"
      >
        <div className="flex flex-col">
          <Header />
          <main className="flex-1 min-h-screen">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
    </ClerkProvider>
  );
}
