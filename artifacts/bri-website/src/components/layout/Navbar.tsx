import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ChevronDown, ExternalLink } from "lucide-react";
import { industries } from "@/data/industries";
import { technicalResources } from "@/data/technicalResources";

const productCategories = [
  "Rubber Sheets",
  "Radiation Shielding",
  "Electrical Insulation Mats",
  "Rubberized Fabrics",
  "Tank Lining",
  "Sports Flooring",
];

export function Navbar() {
  const [_location] = useLocation();

  return (
    <nav
      className="sticky top-0 z-50 w-full h-[68px] flex items-center px-4 md:px-8"
      style={{ background: '#07090f', borderBottom: '1px solid rgba(255,255,255,0.07)' }}
    >
      <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <img src="/bri-logo.png" alt="BRI" style={{ height: '34px', width: '34px', borderRadius: '6px' }} />
          <div className="flex flex-col">
            <span className="font-bold text-sm leading-none text-white">Boron Rubbers India</span>
            <span className="text-[10px] mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>Advanced Rubber Solutions</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">

          {/* Products */}
          <div className="relative group">
            <Link href="/products" className="flex items-center gap-1 text-sm font-medium transition-colors" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Products <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-200" />
            </Link>
            <div className="absolute top-full left-0 pt-3 hidden group-hover:block w-52 z-50">
              <div className="rounded-xl shadow-2xl p-2 flex flex-col gap-0.5" style={{ background: '#111318', border: '1px solid rgba(255,255,255,0.1)' }}>
                {productCategories.map(cat => (
                  <Link key={cat} href="/products" className="block px-3 py-2 text-sm font-medium rounded-lg transition-colors" style={{ color: 'rgba(255,255,255,0.65)' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(26,127,193,0.15)', e.currentTarget.style.color = '#2A95D8')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent', e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Industries */}
          <div className="relative group">
            <span className="flex items-center gap-1 text-sm font-medium transition-colors cursor-pointer" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Industries <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-200" />
            </span>
            <div className="absolute top-full left-0 pt-3 hidden group-hover:block w-56 z-50">
              <div className="rounded-xl shadow-2xl p-2 flex flex-col gap-0.5" style={{ background: '#111318', border: '1px solid rgba(255,255,255,0.1)' }}>
                {industries.map(ind => (
                  ind.externalUrl ? (
                    <a
                      key={ind.id}
                      href={ind.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors"
                      style={{ color: 'rgba(255,255,255,0.65)' }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'rgba(26,127,193,0.15)', e.currentTarget.style.color = '#2A95D8')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent', e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
                    >
                      {ind.name}
                      <ExternalLink className="w-3 h-3 ml-1 shrink-0" />
                    </a>
                  ) : (
                    <Link
                      key={ind.id}
                      href={`/industries/${ind.slug}`}
                      className="block px-3 py-2 text-sm font-medium rounded-lg transition-colors"
                      style={{ color: 'rgba(255,255,255,0.65)' }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'rgba(26,127,193,0.15)', e.currentTarget.style.color = '#2A95D8')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent', e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
                    >
                      {ind.name}
                    </Link>
                  )
                ))}
              </div>
            </div>
          </div>

          {/* Technical Resources */}
          <div className="relative group">
            <Link href="/technical-resources" className="flex items-center gap-1 text-sm font-medium transition-colors" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Technical <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-200" />
            </Link>
            <div className="absolute top-full left-0 pt-3 hidden group-hover:block w-60 z-50">
              <div className="rounded-xl shadow-2xl p-2 flex flex-col gap-0.5" style={{ background: '#111318', border: '1px solid rgba(255,255,255,0.1)' }}>
                {technicalResources.map(res => (
                  <a
                    key={res.id}
                    href={`/technical-resources#${res.anchor}`}
                    className="block px-3 py-2 text-sm font-medium rounded-lg transition-colors"
                    style={{ color: 'rgba(255,255,255,0.65)' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(26,127,193,0.15)', e.currentTarget.style.color = '#2A95D8')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent', e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
                  >
                    {res.title}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <Link href="/about" className="text-sm font-medium transition-colors" style={{ color: 'rgba(255,255,255,0.7)' }}>
            About
          </Link>

          <Link href="/contact" className="text-sm font-medium transition-colors" style={{ color: 'rgba(255,255,255,0.7)' }}>
            Contact
          </Link>
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/contact">
            <Button
              className="rounded-full font-semibold px-5 text-white text-sm h-9"
              style={{ background: '#1A7FC1' }}
              data-testid="nav-request-quote"
            >
              Request Quote
            </Button>
          </Link>
        </div>

        {/* Mobile */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" data-testid="nav-mobile-menu">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col gap-4 pt-10 bg-[#111318] border-l border-white/10 text-white">
              <Link href="/" className="font-bold text-lg text-white">Home</Link>
              <Link href="/products" className="font-bold text-lg text-white">Products</Link>
              <Link href="/technical-resources" className="font-bold text-lg text-white">Technical Resources</Link>
              <Link href="/about" className="font-bold text-lg text-white">About Us</Link>
              <div className="flex flex-col gap-2">
                <span className="font-semibold text-sm text-white/40 uppercase tracking-wider">Industries</span>
                {industries.map(ind => (
                  ind.externalUrl ? (
                    <a key={ind.id} href={ind.externalUrl} target="_blank" rel="noopener noreferrer"
                      className="font-medium pl-3 py-1 text-sm text-white/60 flex items-center gap-1">
                      {ind.name} <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <Link key={ind.id} href={`/industries/${ind.slug}`} className="font-medium pl-3 py-1 text-sm text-white/60">
                      {ind.name}
                    </Link>
                  )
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
