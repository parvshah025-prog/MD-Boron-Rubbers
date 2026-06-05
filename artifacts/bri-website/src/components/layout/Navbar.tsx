import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ChevronDown } from "lucide-react";
import { industries } from "@/data/industries";
import { technicalResources } from "@/data/technicalResources";

export function Navbar() {
  const [location] = useLocation();
  const isHome = location === "/";

  const navBg = isHome
    ? "bg-[#07090f]/80 backdrop-blur-md border-b border-white/[0.06]"
    : "bg-white border-b border-gray-200 shadow-sm";

  const textColor = isHome ? "text-white/80 hover:text-white" : "text-[#1A2332] hover:text-[#1A7FC1]";
  const logoText = isHome ? "text-white" : "text-[#1A2332]";
  const logoSub = isHome ? "text-white/40" : "text-gray-400";

  return (
    <nav className={`sticky top-0 z-50 w-full h-[72px] flex items-center px-4 md:px-8 transition-all duration-300 ${navBg}`}>
      <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-3">
          <img src="/bri-logo.png" alt="BRI" style={{ height: '36px', width: '36px', borderRadius: '6px' }} />
          <div className="flex flex-col">
            <span className={`font-sans font-bold leading-none ${logoText}`}>Boron Rubbers India</span>
            <span className={`font-sans font-normal text-[10px] ${logoSub}`}>Advanced Rubber Solutions</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {/* Products dropdown */}
          <div className="relative group cursor-pointer">
            <span className={`font-sans font-medium text-[14px] flex items-center gap-1 transition-colors ${textColor}`}>
              Products <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-200" />
            </span>
            <div className="absolute top-full left-0 pt-4 hidden group-hover:block w-52">
              <div className="bg-white border border-gray-200 rounded-xl shadow-xl p-2 flex flex-col gap-0.5">
                {['Rubber Sheets', 'Radiation Shielding', 'Electrical Insulation Mats', 'Rubberized Fabrics', 'Tank Lining', 'Sports Flooring'].map(cat => (
                  <Link key={cat} href="/contact" className="block px-3 py-2 text-sm font-medium text-[#1A2332] hover:bg-[#E8F4FD] hover:text-[#1A7FC1] rounded-lg transition-colors">
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Industries dropdown */}
          <div className="relative group cursor-pointer">
            <span className={`font-sans font-medium text-[14px] flex items-center gap-1 transition-colors ${textColor}`}>
              Industries <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-200" />
            </span>
            <div className="absolute top-full left-0 pt-4 hidden group-hover:block w-52">
              <div className="bg-white border border-gray-200 rounded-xl shadow-xl p-2 flex flex-col gap-0.5">
                {industries.map(ind => (
                  <Link key={ind.id} href={`/industries/${ind.slug}`} className="block px-3 py-2 text-sm font-medium text-[#1A2332] hover:bg-[#E8F4FD] hover:text-[#1A7FC1] rounded-lg transition-colors">
                    {ind.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Technical Resources dropdown */}
          <div className="relative group cursor-pointer">
            <Link href="/technical-resources" className={`font-sans font-medium text-[14px] flex items-center gap-1 transition-colors ${textColor}`}>
              Technical Resources <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-200" />
            </Link>
            <div className="absolute top-full left-0 pt-4 hidden group-hover:block w-64">
              <div className="bg-white border border-gray-200 rounded-xl shadow-xl p-2 flex flex-col gap-0.5">
                {technicalResources.map(res => (
                  <Link key={res.id} href={`/technical-resources/${res.slug}`} className="block px-3 py-2 text-sm font-medium text-[#1A2332] hover:bg-[#E8F4FD] hover:text-[#1A7FC1] rounded-lg transition-colors">
                    {res.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link href="/contact" className={`font-sans font-medium text-[14px] transition-colors ${textColor}`}>
            Contact
          </Link>
        </div>

        <div className="hidden md:flex">
          <Link href="/contact">
            <Button
              className="rounded-full font-semibold px-6 text-white text-sm h-10"
              style={{ background: '#1A7FC1' }}
              data-testid="nav-request-quote"
            >
              Request Quote
            </Button>
          </Link>
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={isHome ? "text-white hover:bg-white/10" : ""} data-testid="nav-mobile-menu">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col gap-6 pt-12">
              <Link href="/" className="font-sans font-bold text-lg">Home</Link>
              <Link href="/technical-resources" className="font-sans font-bold text-lg">Technical Resources</Link>
              <div className="flex flex-col gap-2">
                <span className="font-sans font-bold text-lg text-gray-400">Industries</span>
                {industries.map(ind => (
                  <Link key={ind.id} href={`/industries/${ind.slug}`} className="font-sans font-medium pl-4 py-1 text-[#1A2332]">
                    {ind.name}
                  </Link>
                ))}
              </div>
              <Link href="/contact" className="mt-auto">
                <Button className="w-full text-white rounded-full font-semibold" style={{ background: '#1A7FC1' }}>
                  Request Quote
                </Button>
              </Link>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
