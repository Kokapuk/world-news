import { Provider } from '@/ui/provider';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'World News',
  description: 'World News - Always stay informed',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
