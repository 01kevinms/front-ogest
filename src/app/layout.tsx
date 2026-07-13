
import "./globals.css";
import { ReactQueryProvider } from "../providers/react-query";
import { AuthProvider } from "../services/auth.guard";

export const metadata = {
  title: "Obra Gestf",
  description: "Criado com Next.js",
  icons: "/icon.png?v=1",
  other: [
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "true" },
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Poppins:wght@100;400;700&display=swap",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <ReactQueryProvider>
        <AuthProvider>
          {children}
          </AuthProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
