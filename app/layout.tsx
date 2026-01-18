import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// 🔥 SEO OPTIMIZATION (Task Requirement ✅)
export const metadata: Metadata = {
  title: "Snickers.AI | The Future of Hunger Relief",
  description: "Experience the AI-rebranded Snickers. Create custom flavors with our Neural Flavor Lab and explore the future of snacking.",
  keywords: ["Snickers", "AI", "Chocolate", "Future Food", "Rebrand", "Next.js", "Firebase"],
  openGraph: {
    title: "Snickers.AI | Rebranded with AI",
    description: "Not you when you're hungry? Try the AI-generated Snickers experience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}