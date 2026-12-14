import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-1-gray-three.vercel.app"),
  title: {
    default: "Abdulwasiu Mufutau | Full-Stack Developer",
    template: "%s | Abdulwasiu Mufutau",
  },
  description:
    "Portfolio of Abdulwasiu Mufutau, a developer building responsive and user-friendly web applications with modern technologies.",
  openGraph: {
      type: "website",
      title: "Abdulwasiu Mufutau | Full-Stack Developer",
      description: "Portfolio of Abdulwasiu Mufutau, a developer building responsive and user-friendly web applications with modern technologies.",
      siteName: "Abdulwasiu Mufutau",
      images: [
          {
              url: "/images/og-image.png",
              width: 1200,
              height: 630,
              alt: "Abdulwasiu Mufutau - Full-Stack Developer",
          },
      ],
  },
  twitter: {
      card: "summary_large_image",
      title: "Abdulwasiu Mufutau | Full-Stack Developer",
      description: "Portfolio of Abdulwasiu Mufutau, a developer building responsive and user-friendly web applications with modern technologies.",
      images: ["/images/og-image.png"],
  },
  verification: {
    google: "AoVF3IdxoH4xpKxB6ariNiMq13zS0z25xmbMn7sk5I8",
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${playfair.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
