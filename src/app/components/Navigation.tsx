import Link from "next/link";

function Navigation() {
  return (
    <nav className="fixed top-0 right-0 left-0 shadow-md py-4 bg-[#003d5d] z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link href={"/"} className="flex items-center">
            {/* <div className="flex items-center"> */}
            <div className="flex justify-center items-center rounded-full w-9 h-9 font-bold text-xl mr-2 text-[#003d5b] bg-[#edae49]">
              DS
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Digital<span className="text-[#edae49]">Store</span>
            </span>
            {/* </div> */}
          </Link>
          <div className="hidden md:block grow max-w-lg">
            <form className="group relative">
              <input
                type="text"
                placeholder="Search for Products..."
                className="w-full border bg-white/10 border-white/20 rounded-full py-2 pr-10 pl-4 text-white placeholder-white/50 focus:border-transparent focus:outline-none focus:ring-2 transition-all ring-[#edae49]"
              />
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-1/2 text-white/70 p-1.5 hover:text-white rounded-full transition-colors cursor-pointer"
              >
                <i className="bx bx-search text-xl"></i>
              </button>
            </form>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <div className="group">
              <button className="hover:text-[#edae49] hover:bg-white/10 text-white/90 transition-colors p-2 rounded-full flex items-center">
                <i className="bx bx-store text-2xl mr-1"></i>
                <span className="hidden md:inline text-base font-medium">Products</span>
                <i className="bx bx-chevron-down ml-1"></i>
              </button>
            </div>
            <Link
              href={"/cart"}
              className="text-white/90 flex justify-center items-center p-2 rounded-full hover:text-[#edae49] transition-colors hover:bg-white/10"
            >
              <i className="bx bx-cart text-2xl"></i>
            </Link>
            <Link
              href={"/cart"}
              className="text-white/90 flex justify-center items-center p-2 rounded-full hover:text-[#edae49] transition-colors hover:bg-white/10"
            >
              <i className="bx bx-user text-2xl"></i>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
