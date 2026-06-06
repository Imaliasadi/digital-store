import Link from "next/link";
import Image from "next/image";
import React from "react";

function Hero() {
  return (
    <div className="relative h-[80vh] mb-16 overflow-hidden bg-linear-to-r from-[#003d5b] to-[#00798c]">
      <div className="max-w-7xl mx-auto px-4 pt-24 h-full flex flex-col">
        <div className="flex grow flex-col md:flex-row items-center justify-center md:justify-between">
          <div className="w-1/2 text-center md:text-left mb-10 md:mb-0 z-10">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              <div className="mb-2">
                Discover <span className="text-[#edae49]">Premium</span>
              </div>
              <div>Products</div>
            </h1>
            <p className="text-xl text-white/80 max-w-lg mb-10">
              Experience exceptional quality and service with our curated selection of
              premium products.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 md:justify-start ">
              <Link
                href="/products"
                className="px-8 py-3 bg-[#d1495b] text-white rounded-full hover:bg-[#d1495b]/90 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center"
              >
                Shop now <i className="bx bx-chevron-right ml-1 text-xl"></i>
              </Link>
            </div>
          </div>
          <div className="w-1/2 relative z-10 flex justify-center md:justify-end">
            <Link href="/products" className="relative cursor-pointer group">
              <div className="absolute inset-4 rounded-full bg-white/20 backdrop-blur-sm animate-pulse group-hover:bg-white/40 transition-colors"></div>
              <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl shadow-2xl trransform rotate-3 group-hover:rotate-0 transition-transform duration-500">
                <Image
                  src="/images/product001.png"
                  alt="featured product image"
                  width={500}
                  height={400}
                  className="rounded-lg drop-shadow-2xl object-contain"
                />
                <div className="absolute -bottom-4 -right-4 bg-[#edae49] text-white px-4 py-2 rounded-full shadlg text-sm font-bold">
                  New arrival
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
