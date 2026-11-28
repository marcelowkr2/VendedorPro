import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import { QueryProvider } from '../components/query-provider';
import { ServiceWorkerRegistration } from '../components/service-worker-registration';

export const metadata: Metadata = {
  title: 'VendedorPro — Gestão Comercial',
  description: 'SaaS comercial para vendedores: produtos, clientes, pedidos, estoque e relatórios.',
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, title: 'VendedorPro', statusBarStyle: 'default' },
  icons: { apple: '/icons/apple-touch-icon.png' },
};

export const viewport: Viewport = { themeColor: '#4f46e5' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-slate-50 text-slate-800 antialiased">
        <ServiceWorkerRegistration />
        <QueryProvider>
          {children}
        </QueryProvider>
        <Toaster position="bottom-right" toastOptions={{ duration: 4000 }} />
      </body>
    </html>
  );
}