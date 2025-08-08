import type { Metadata } from "next";
import "./globals.css";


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
    <html lang="en">
      <body className="font-poppins antialiased"
      >
        {children}
      </body>
    </html>
  );
}
