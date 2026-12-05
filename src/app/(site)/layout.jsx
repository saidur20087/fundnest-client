import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Basic layout: navbar + page + footer (the dashboard has its own layout)
export default function SiteLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-4.25rem)]">{children}</main>
      <Footer />
    </>
  );
}
