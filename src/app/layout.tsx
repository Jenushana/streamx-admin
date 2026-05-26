import './globals.css'
import Sidebar from "@/src/components/Sidebar";

export default function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode
}) {
  return (
      <html lang="en">
      <body className="bg-black text-white">
      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
      </body>
      </html>
  )
}