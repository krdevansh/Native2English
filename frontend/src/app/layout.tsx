import type { Metadata } from 'next';
import './globals.css';
import Providers from './Providers';
import AITeacherWidget from '@/components/AITeacherWidget';

export const metadata: Metadata = {
  title: 'Native2English - Learn English Fluently',
  description: 'Master English with interactive lessons, reading, writing, speaking, grammar, and vocabulary exercises.',
  keywords: ['English learning', 'language', 'reading', 'writing', 'speaking', 'grammar', 'vocabulary'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-poppins">
        <Providers>
          {children}
          <AITeacherWidget />
        </Providers>
      </body>
    </html>
  );
}
