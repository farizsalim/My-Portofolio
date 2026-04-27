import { Inter, Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import '@fortawesome/fontawesome-free/css/all.min.css';
import NextAuthProvider from "@/components/NextAuthProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-plus-jakarta" });

export const metadata = {
  title: "Achmad Fariz Salim | MERN • IT Operations • Portfolio",
  description:
    "Fresh graduate Informatika dengan passion di pengembangan web full-stack dan infrastruktur TI.",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${plusJakartaSans.variable}`}
    >
      <head />
      <body suppressHydrationWarning><NextAuthProvider>{children}</NextAuthProvider></body>
    </html>
  );
}
