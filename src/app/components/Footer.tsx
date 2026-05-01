import Link from "next/link";

function Footer() {
  return (
    <footer>
      <div className="bg-[#003d5b] py-16">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex flex-col md:flex-row items-center justify-between ">
            <div className="mb-8 md:mb-0 md:max-w-xl">
              <h2 className="text-3xl font-bold text-white mb-2">Join our newsletter</h2>
              <p className="text-white/80">
                Get the latest products, promotions, and tech news delivered to your
                inbox.
              </p>
            </div>
            <div className="w-full md:w-auto">
              <form className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="transition-all px-5 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-[#edea49] min-w-60"
                  required
                />
                <button
                  className="bg-[#edae49] hover:bg-[#edea49]/90 text-white px-6 py-3 rounded-lg transform hover:scale-105 font-medium flex items-center justify-center transition-all"
                  type="submit"
                >
                  Subscribe <i className="bx bx-envelope ml-2"></i>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto py-16">
        <div className="grid grid-cols md:grid-cols-12 gap-8 ">
          <div className="col-span-2 md:col-span-4">
            <Link href={"/"} className="flex items-center mb-6 ">
              <div className="bg-[#edae49] text-[#003d5b] w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl mr-2">
                DS
              </div>
              <span className="text-xl font-bold text-[#003d5b]">Digital</span>
              <span className="text-[#edae49] font-bold">Store</span>
            </Link>
            <p className="text-gray-600 mb-6">
              Elevating your tech experience with premium products and exceptional
              service.
            </p>
            <div className="flex space-x-4">
              {["facebook", "twitter", "instagram", "youtube"].map((platform) => (
                <a
                  href="#"
                  key={platform}
                  className="group flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 hover:bg-[#003d5b] transform hover:scale-110"
                >
                  <i
                    className={`bx bxl-${platform} text-gray-500 group-hover:text-white text-xl transition-colors`}
                  ></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
