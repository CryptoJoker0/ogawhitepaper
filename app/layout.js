import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: "OGAPE X1 Whitepaper",
  description: "The First Ape On X1"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#000', fontFamily: 'Arial, sans-serif' }}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
