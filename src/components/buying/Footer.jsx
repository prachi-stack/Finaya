import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="text-white rounded-lg overflow-hidden mx-auto container">
      {/* Top Green Section */}
      <div className="bg-[#003B34] px-40 pt-20 pb-10 ">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          {/* Left Section */}
          <div className="flex flex-col">
            <h2 className="text-4xl font-semibold mb-4">
              Get Personal Buying <br /> or Selling Assistant
            </h2>
            <button className="flex items-center bg-white text-black gap-2 border border-white rounded-full p-2 px-4 w-fit">
              Book Call
              <ArrowRight size={16} />
            </button>
            <p className="text mt-20 text-[#FFFFFF]/50">contact@finaya.com</p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-3 gap-10 mr-20 text-lg">
            <div className="flex flex-col gap-4">
              <h3 className="font-semibold mb-2 text-xl">Products</h3>
              {["Buy", "Sell", "Insure", "Get Loan"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="flex items-center gap-2 text-[#FFFFFF]/50"
                >
                  {item} <ArrowUpRight size={18} />
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="font-semibold mb-2 text-xl ">Partners</h3>
              {[
                "Blog",
                "Privacy Policy",
                "Terms & Conditions",
                "Other Doc",
              ].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="flex items-center gap-2 text-[#FFFFFF]/50"
                >
                  {item} <ArrowUpRight size={18} />
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="font-semibold mb-2 text-xl">Company</h3>
              {["Instagram", "Facebook", "Twitter", "LinkedIn"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="flex items-center gap-2 text-[#FFFFFF]/50"
                >
                  {item} <ArrowUpRight size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <hr className="border-t-2 border-[#303030] my-4" />
        <div className="flex justify-between w-full  text-[#707070]">
          <p>All copyrights by Finaya @ 2025</p>
          <p>Design <span className="text-white">and</span>  developed by Ajay Sharma</p>
        </div>
      </div>

      {/* Bottom Section with Background Image */}
      <div
        className=" relative text-center py-10 h-80"
        style={{
          backgroundImage: "url('/footer.png')",
          backgroundSize: "100% 100%",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      >
        {/* Overlay for dimming image if needed */}
<div className="absolute inset-0 bg-gradient-to-b from-[#003B34] via-[#003B34]/80 to-transparent"></div>

          
      </div>
    </footer>
  );
}
