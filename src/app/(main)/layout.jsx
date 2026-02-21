import Navbar from "@/components/shared/navbar/Navbar";
import Footer from "@/components/shared/footer/Footer";

export default function MainLayout({ children }) {
  return (
    <div className="flex flex-col flex-1 w-full min-h-screen">
      <Navbar />
      <div className="flex-1 flex flex-col w-full">{children}</div>
      <Footer />
    </div>
  );
}
