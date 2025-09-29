import { Poppins } from 'next/font/google';
import "./globals.css";
import Navbar from '@/components/navbar';
import { Footer } from '@/components';

export const metadata = {
  title: "Trakky POS - Efficient Point of Sale",
  description: "Trakky POS is a complete point of sale system for salons and retail businesses.",
};

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
