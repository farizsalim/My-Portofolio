import { Inter, Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import '@fortawesome/fontawesome-free/css/all.min.css';
import NextAuthProvider from "@/components/NextAuthProvider";

export const dynamic = 'force-dynamic';

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-plus-jakarta" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://farizsalim.click';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Achmad Fariz Salim | Web Developer & IT Operations",
    template: "%s | Achmad Fariz Salim",
  },
  description:
    "Achmad Fariz Salim — Web Developer MERN Stack & IT Operations. Fresh graduate Informatika Universitas Mataram, berpengalaman magang IT Operation di PT. Citra Palu Minerals dan pelatihan MERN Bootcamp Eduwork. Spesialis membangun aplikasi web modern dan mengelola infrastruktur TI pertambangan.",
  keywords: [
    "Fariz Salim",
    "Achmad Fariz Salim",
    "Achmad Fariz",
    "Fariz",
    "Salim",
    "Achmad",
    "Web Developer",
    "MERN Stack Developer",
    "IT Operations",
    "IT Tambang",
    "IT Operation Pertambangan",
    "IT Infrastructure",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "Web Developer NTB",
    "Web Developer Mataram",
    "Informatika Universitas Mataram",
    "Portfolio Web Developer Indonesia",
  ],
  authors: [{ name: "Achmad Fariz Salim", url: SITE_URL }],
  creator: "Achmad Fariz Salim",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    title: "Achmad Fariz Salim | Web Developer & IT Operations",
    description:
      "Web Developer MERN Stack & IT Operations. Fresh graduate Informatika Universitas Mataram dengan pengalaman magang IT Operation di PT. Citra Palu Minerals.",
    siteName: "Achmad Fariz Salim Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Achmad Fariz Salim - Web Developer & IT Operations Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Achmad Fariz Salim | Web Developer & IT Operations",
    description:
      "Web Developer MERN Stack & IT Operations. Fresh graduate Informatika Universitas Mataram dengan pengalaman magang di PT. Citra Palu Minerals.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: SITE_URL,
  },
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
