import { Bebas_Neue, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

// Bebas Neue isn't a variable font, so its one weight must be named.
const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas-neue",
});

// Plus Jakarta Sans is a variable font: one file covers every weight
// (we use 400, 600 and 700), so no weight list is needed.
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata = {
  title: "Curren Hamlet | Web design & tech support",
  description:
    "Websites and tech support for small teams who'd rather be doing their real work.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${plusJakartaSans.variable} scroll-pt-28 motion-safe:scroll-smooth`}
    >
      <body className="bg-bg text-body text-text antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
