import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

export const metadata = {
  title: "Galderma India Sun-care — Distribution & Attach Compiler",
  description:
    "A data compiler for Galderma India sun-care: sales, channels, regions and customer base.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Figtree:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="min-h-screen flex">
          <Sidebar />
          <div className="flex-1 min-w-0 flex flex-col">
            <Topbar />
            <main className="flex-1 px-5 md:px-8 py-6 max-w-[1400px] w-full mx-auto">
              {children}
            </main>
            <footer className="px-5 md:px-8 py-5 text-[11px] text-muted border-t border-line">
              Illustrative mockup · figures are synthetic and demonstrate method, not Galderma performance ·
              data compiler · GRAD 3.0 Galderma Sunscreen Challenge
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
