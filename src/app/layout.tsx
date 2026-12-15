import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";



const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Giuseppe Giordano | Web Developer",
  description:
  "Portfolio personale di Giuseppe Giordano - Web Developer Progetti, competenze tecniche e contatti. "
}

export default function RootLayout({ children }: { children: React.ReactNode; }) { 

  return (

    <html lang="it" className="dark">
      <body className={`${jakarta.className} bg-zinc-950 text-zinc-100 antialiased overflow-x-hidden`}>
        {children}
        </body>
    </html>
  );

}

