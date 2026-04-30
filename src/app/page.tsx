import Link from "next/link";
import Footer from "./components/Footer";
import Navigation from "./components/Navigation";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <div className="grow p-24">
        <Link href={"/products"} className="text-blue-500">
          Go to Products
        </Link>
      </div>
      <Footer />
    </div>
  );
}
