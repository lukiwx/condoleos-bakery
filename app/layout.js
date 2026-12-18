import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { SiteProvider } from "@/context/SiteContext";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  title: "Condoleo's Bakery | Panadería Artesanal, Pastelería & Catering",
  description:
    "Panadería artesanal de masa madre, facturería de manteca, pastelería clásica y servicio de catering para eventos.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${fraunces.variable} ${plusJakarta.variable}`}>
      <body className="font-sans antialiased bg-bgPrimary text-textPrimary min-h-screen">
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
