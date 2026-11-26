import type { Metadata } from "next";
import "./globals.css";
import NavigationWarmup from "./components/NavigationWarmup";

export const metadata: Metadata = {
  title: "Reach Vietnam | Vietnamese Commodities, Sourced to Spec and Shipped Worldwide",
  description: "Reach Vietnam sources and exports charcoal, biomass fuel, tropical produce and spices from Vietnam across two sectors — Energy and Agri-Food — graded to specification, inspected pre-shipment, and export-ready to any destination.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>{children}<NavigationWarmup/></body>
    </html>
  );
}
