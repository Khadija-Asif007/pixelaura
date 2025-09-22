import "./globals.css";

export const metadata = {
  title: "PixelAura",
  description: "PixelAura - Where creativity meets pixels and design comes alive.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 font-sans">
        <header className="bg-white shadow-md sticky top-0 z-50">
          <nav className="container mx-auto flex justify-between items-center p-4">
            <h1 className="text-2xl font-bold text-purple-600">PixelAura</h1>
            <ul className="flex space-x-6">
              <li><a href="/" className="hover:text-purple-600">Home</a></li>
              <li><a href="/about" className="hover:text-purple-600">About</a></li>
              <li><a href="/contact" className="hover:text-purple-600">Contact</a></li>
            </ul>
          </nav>
        </header>
        <main className="container mx-auto p-6">{children}</main>
        <footer className="bg-gray-100 text-center py-4 mt-10">
          <p className="text-sm text-gray-600">© 2025 PixelAura. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
