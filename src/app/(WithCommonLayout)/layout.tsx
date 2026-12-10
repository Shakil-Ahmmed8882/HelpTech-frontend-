import { Navbar } from "@/src/components/UI/navbar";
import Footer from "@/src/components/UI/navigation/footer/Footer";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </div>
  );
}
