import Footer from "./_components/footer/Footer";
import Navbar from "./_components/navbar/Navbar";

export default function MainLayout({ children }) {
  return (
    <div className="flex flex-col flex-1 w-full min-h-screen">
      <Navbar />
      <div className="flex-1 flex flex-col w-full">{children}</div>
      <Footer />
    </div>
  );
}
