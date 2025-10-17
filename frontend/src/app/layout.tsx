import "./globals.css";
import QueryProvider from "@/providers/QueryProvider";

export const metadata = {
  title: "My Next.js App",
  description: "Using TanStack Query with Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
