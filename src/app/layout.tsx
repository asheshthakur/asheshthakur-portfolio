import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Caveat, Instrument_Serif } from "next/font/google";
import "./globals.css";

const serifFont = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const sansFont = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const handwritingFont = Caveat({
  variable: "--font-handwriting",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://asheshthakur.github.io/asheshthakur-portfolio"),
  title: "Ashesh Thakur: Creative Growth & GTM Operator",
  description: "Personal worktable and portfolio of Ashesh Thakur. GTM Strategy, AI Automation, Content Architecture, and Growth Systems.",
  keywords: [
    "Ashesh Thakur",
    "Creative Growth",
    "GTM Operator",
    "Go-to-Market Strategy",
    "AI Automation",
    "Content Strategy",
    "Digital Marketing",
    "Dubai AI"
  ],
  authors: [{ name: "Ashesh Thakur" }],
  creator: "Ashesh Thakur",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ashnetr.com",
    title: "Ashesh Thakur: Creative Growth & GTM Operator",
    description: "Personal worktable and portfolio of Ashesh Thakur. GTM Strategy, AI Automation, Content Architecture, and Growth Systems.",
    siteName: "Ashesh Thakur Portfolio",
    images: [
      {
        url: "/assets/work/revent-card-v2.jpg",
        width: 1200,
        height: 630,
        alt: "Ashesh Thakur Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashesh Thakur: Creative Growth & GTM Operator",
    description: "Personal worktable and portfolio of Ashesh Thakur. GTM Strategy, AI Automation, Content Architecture, and Growth Systems.",
    images: ["/assets/work/revent-card-v2.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${serifFont.variable} ${sansFont.variable} ${monoFont.variable} ${handwritingFont.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#F3EFEA] text-[#141414] selection:bg-[#141414] selection:text-[#FAF8F5] font-sans">
        {children}
      </body>
    </html>
  );
}


