import './globals.css';

export const metadata = {
  title: 'Liftoff.ai - Startup Community Platform',
  description: 'Community platform for entrepreneurs running SMBs in India, powered by Wadhwani Foundation',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}
