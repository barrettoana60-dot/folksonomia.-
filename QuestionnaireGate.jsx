import './globals.css';
import { APP_NAME } from '@/lib/constants';

export const metadata = {
  title: APP_NAME,
  description: 'Sistema colaborativo de documentação museológica com folksonomia, aprendizado incremental e automação curatorial.',
  applicationName: APP_NAME
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
