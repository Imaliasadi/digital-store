import React from "react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

interface Props {
  children: React.ReactNode;
}

function StoreLayout({ children }: Props) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="grow pt-24">{children}</main>
      <Footer />
    </div>
  );
}

export default StoreLayout;
