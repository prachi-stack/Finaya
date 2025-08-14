import { ArrowRight, MessagesSquare } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="bg-[#007668] text-white flex flex-col items-center justify-center px-6 md:px-80 py-40">
      {/* Logo */}
      <div className="mb-10">
        <img src="/learnlogo.png" alt="" className="" />
      </div>
      {/* Tags Section */}
      <div className="grid md:grid-cols-3 gap-8 text-sm">
        
        {/* Examples */}
        <div className="flex flex-col items-center gap-3">
          <MessagesSquare strokeWidth={1.5} className="w-8 h-8" />
          <h3 className="font-semibold text-lg my-2">Examples</h3>
          <div className="bg-[#F7F9FB]/30 rounded-xl p-2 w-full ">
            What is floating mortgage rate?
          </div>
          <div className="bg-[#F7F9FB]/30 rounded-xl p-2 w-full">
            "Got any creative ideas for a 10year <br /> old’s birthday?"
          </div>
          <div className="bg-[#F7F9FB]/30 rounded-xl p-2 w-full">
            How do I determine the right price for my home?
          </div>
        </div>

        {/* Capabilities */}
        <div className="flex flex-col items-center gap-3">
          <img src="/sparkles.png" alt="" className="w-8 h-8" />
          <h3 className="font-semibold text-lg my-2">Capabilities</h3>
          <div className="bg-[#F7F9FB]/30 rounded-xl p-2 w-full">
            Find me 3 bedroom houses in Tacoma <br /> with a yard and a good school district.
          </div>
          <div className="bg-[#F7F9FB]/30 rounded-xl p-2 w-full">
            Find me the best home in Bellevue  <br /> within my budget.
          </div>
          <div className="bg-[#F7F9FB]/30 rounded-xl p-2 w-full">
            Find me the best 4 bedroom house in <br /> Kirkland that will appreciate higher <br /> than average.
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col items-center gap-3">
          <img src="/ShieldWarning.png" alt="" className="w-8 h-8" />
          <h3 className="font-semibold my-2 text-lg">Legal</h3>
          <div className="bg-[#F7F9FB]/30 rounded-xl p-2 w-full">
            Why are inspections and appraisals <br /> important?
          </div>
          <div className="bg-[#F7F9FB]/30 rounded-xl p-2 w-full">
            What are the differences between pre- <br /> approval and pre-qualification?
          </div>
          <div className="bg-[#F7F9FB]/30 rounded-xl p-2 w-full">
            What are the legal consequences of <br /> defaulting on a loan?
          </div>
        </div>
      </div>

      {/* Search bar */}
      
    </section>
  );
}
