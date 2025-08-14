export const metadata = { title: "PROMIS CAT", description: "Texas Spine and Scoliosis, Austin TX" };
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="w-full bg-white/80 backdrop-blur border-b border-gray-200">
          <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <img src="/logo_new.png" alt="Clinic Logo" className="h-10" />
              <div>
                <div className="text-xl font-semibold text-gray-900">PROMIS Health Survey (CAT)</div>
                <div className="text-sm text-gray-600">Texas Spine and Scoliosis, Austin TX</div>
              </div>
            </div>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}