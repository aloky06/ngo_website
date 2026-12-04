export const metadata = {
  title: 'NGO Website',
  description: 'Creating an NGO website using Tailwind CSS and Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
