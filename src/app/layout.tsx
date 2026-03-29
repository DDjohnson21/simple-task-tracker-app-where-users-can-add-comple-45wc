import './globals.css';
import { Navbar } from "@/components/Navbar";
export const metadata = { title: "ZenList - Simplify Your Day", description: "Unlock a clutter-free mind with the ultimate minimalist task tracker for effortless daily productivity." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="bg-gray-950 text-gray-100 min-h-screen"><Navbar />{children}</body></html>);
}