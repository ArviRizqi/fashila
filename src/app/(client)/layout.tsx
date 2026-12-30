import "@fontsource-variable/dm-sans";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import type { Metadata } from "next";
import "@/styles/globals.css";
import "@/styles/boutique.css";
import "@/styles/issue.css";
import "@/styles/refine.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ClerkProvider } from "@clerk/nextjs";

export const metadata: Metadata = {
  title: {
    template: "%s - Fashila — Fashion Boutique",
    default: "Fashila — Fashion Boutique",
  },
  description:
    "Fashila is an online store for fashion products, offering a wide range of clothing, accessories, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </ClerkProvider>
  );
}
