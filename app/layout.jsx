import '../src/index.css';

export const metadata = {
  title: 'MarinaPy Core - SaaS Dashboard',
  description: 'MarinaPy enterprise admin panel with real-time telemetry and customer registry.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
