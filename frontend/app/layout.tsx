import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers'; // Import this

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Product Explorer',
  description: 'Scraped product data from WorldOfBooks',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className} suppressHydrationWarning={true}>
        <Providers>
            {children}
            <footer className="bg-white border-t border-gray-200 mt-auto">
                    <div className="container mx-auto px-4 py-6 text-center text-gray-500 text-sm">
                        <p>© 2024 Product Explorer. Scraped data from WorldOfBooks.</p>
                        <div className="mt-2 space-x-4">
                            <a href="/about" className="hover:text-blue-600">About & Architecture</a>
                            <a href="#" className="hover:text-blue-600">GitHub Repo</a>
                        </div>
                    </div>
                </footer>
        </Providers>
      </body>
    </html>
  );
}