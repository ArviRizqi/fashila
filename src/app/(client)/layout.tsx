import { getBoutique } from "@/sanity/lib/boutique";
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

export async function generateMetadata(): Promise<Metadata> {
  const { brand, tagline, description } = await getBoutique();
  const title = brand + " — " + tagline;
  return { title: { default: title, template: "%s | " + title }, description };
}
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = await getBoutique();
  return (
    <ClerkProvider>
      <div className="flex flex-col min-h-screen">
        <Header site={site} />
        <main className="flex-1">{children}</main>
        <Footer site={site} />
      </div>
    </ClerkProvider>
  );
}
