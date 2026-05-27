import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ChevronDown } from "lucide-react";
import { industries } from "@/data/industries";
import { technicalResources } from "@/data/technicalResources";

export function Navbar() {
  const [location] = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full h-[72px] bg-white border-b border-gray-border flex items-center px-4 md:px-8 shadow-sm">
      <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-3">
          <img src="/bri-logo.png" alt="BRI" style={{ height: '36px', width: '36px', borderRadius: '6px' }} />
          <div className="flex flex-col">
            <span className="font-sans font-bold text-bri-navy leading-none">Boron Rubbers India</span>
            <span className="font-sans font-normal text-[10px] text-gray-500">Advanced Rubber Solutions</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <div className="relative group cursor-pointer">
            <Link href="/" className="font-sans font-medium text-[14px] text-bri-navy flex items-center gap-1 hover:text-bri-primary transition-colors">
              Products <ChevronDown className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="relative group cursor-pointer">
            <span className="font-sans font-medium text-[14px] text-bri-navy flex items-center gap-1 hover:text-bri-primary transition-colors">
              Industries <ChevronDown className="w-4 h-4" />
            </span>
            <div className="absolute top-full left-0 pt-4 hidden group-hover:block w-48">
              <div className="bg-white border border-gray-border rounded-md shadow-lg p-2 flex flex-col gap-1">
                {industries.map(ind => (
                  <Link key={ind.id} href={`/industries/${ind.slug}`} className="block px-3 py-2 text-sm font-medium hover:bg-bri-sky hover:text-bri-primary rounded-md transition-colors">
                    {ind.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="relative group cursor-pointer">
            <Link href="/technical-resources" className="font-sans font-medium text-[14px] text-bri-navy flex items-center gap-1 hover:text-bri-primary transition-colors">
              Technical Resources <ChevronDown className="w-4 h-4" />
            </Link>
            <div className="absolute top-full left-0 pt-4 hidden group-hover:block w-64">
              <div className="bg-white border border-gray-border rounded-md shadow-lg p-2 flex flex-col gap-1">
                {technicalResources.map(res => (
                  <Link key={res.id} href={`/technical-resources/${res.slug}`} className="block px-3 py-2 text-sm font-medium hover:bg-bri-sky hover:text-bri-primary rounded-md transition-colors">
                    {res.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="hidden md:flex">
          <Link href="/contact">
            <Button className="bg-bri-primary hover:bg-bri-primary-dark text-white rounded-full font-semibold px-6" data-testid="nav-request-quote">
              Request Quote
            </Button>
          </Link>
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" data-testid="nav-mobile-menu">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col gap-6 pt-12">
              <Link href="/" className="font-sans font-bold text-lg">Home</Link>
              <Link href="/technical-resources" className="font-sans font-bold text-lg">Technical Resources</Link>
              <div className="flex flex-col gap-2">
                <span className="font-sans font-bold text-lg text-gray-500">Industries</span>
                {industries.map(ind => (
                  <Link key={ind.id} href={`/industries/${ind.slug}`} className="font-sans font-medium pl-4 py-1 text-bri-navy">
                    {ind.name}
                  </Link>
                ))}
              </div>
              <Link href="/contact" className="mt-auto">
                <Button className="w-full bg-bri-primary hover:bg-bri-primary-dark text-white rounded-full font-semibold">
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
