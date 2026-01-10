import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sharmila S - Quality Assurance Engineer Portfolio",
  description: "QA Engineer portfolio showcasing 2.5 years of experience in Web3, FinTech, and Admin Panel testing",
  keywords: ["QA Engineer", "Quality Assurance", "Software Testing", "Test Automation", "Selenium", "JMeter"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

