import Script from 'next/script';

export const metadata = {
  title: 'OpenRouter: AI Models & Tools Dashboard',
  description: 'Interactive Dashboard created by Gemini.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="th" className="scroll-smooth">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        {/* Tailwind via CDN to avoid local install */}
        <Script src="https://cdn.tailwindcss.com" strategy="beforeInteractive" />
        <style dangerouslySetInnerHTML={{ __html: `
          body { font-family: 'Sarabun', sans-serif; background-color: #f8fafc; color: #1e293b; }
          .chart-container { position: relative; width: 100%; max-width: 600px; margin-left: auto; margin-right: auto; height: 400px; max-height: 50vh; }
          @media (min-width: 768px) { .chart-container { height: 500px; } }
          .filter-btn.active { background-color: #0d9488; color: white; border-color: #0d9488; }
          .lang-btn.active { background-color: #0d9488; color: white; }
          @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
          .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
        ` }} />
      </head>
      <body className="bg-slate-50">{children}</body>
    </html>
  );
}

