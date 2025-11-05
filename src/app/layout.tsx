import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';
import { cn } from '@/lib/utils';
import { Inter, Poppins, Orbitron } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({ subsets: ['latin'], weight: ['500', '700', '800'], variable: '--font-poppins' });
const orbitron = Orbitron({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-orbitron' });

export const metadata: Metadata = {
  title: 'Portfolio Pro | Swamy Chandu Atti',
  description: 'The portfolio of a craftsman developer.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth bg-background">
      <body className={cn("font-body antialiased", inter.variable, poppins.variable, orbitron.variable)}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
