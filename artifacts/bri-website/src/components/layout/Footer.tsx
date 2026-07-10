import { Link } from "wouter";
import { Mail, Phone, MapPin, Linkedin, Facebook } from "lucide-react";
import { regularIndustries } from "@/data/industries";

export function Footer() {
  return (
    <footer style={{ background: '#07090f' }} className="pt-16 pb-8 text-white font-sans border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 mb-2">
              <img src="/bri-logo.png" alt="BRI" style={{ height: '36px', width: '36px', borderRadius: '6px' }} />
              <div className="flex flex-col">
                <span className="font-bold text-base leading-none">Boron Rubbers India</span>
                <span className="text-white/40 text-xs mt-0.5">Advanced Rubber Solutions</span>
              </div>
            </div>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
              30+ years of advanced rubber manufacturing. Your technical partner for precision-engineered elastomers since 1994.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="https://www.linkedin.com/company/boron-rubbers-india" target="_blank" rel="noopener noreferrer" className="transition-colors" style={{ color: 'rgba(255,255,255,0.35)' }} data-testid="social-linkedin"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="transition-colors" style={{ color: 'rgba(255,255,255,0.35)' }} data-testid="social-facebook"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-sm uppercase tracking-widest mb-2" style={{ color: '#1A7FC1' }}>Quick Links</h4>
            {[
              { label: 'Home', href: '/' },
              { label: 'About Us', href: '/about' },
              { label: 'Products', href: '/products' },
              { label: 'Technical Resources', href: '/technical-resources' },
              { label: 'Contact / RFQ', href: '/contact' },
            ].map(l => (
              <Link key={l.href} href={l.href} className="text-sm transition-colors" style={{ color: 'rgba(255,255,255,0.55)' }}>
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-sm uppercase tracking-widest mb-2" style={{ color: '#1A7FC1' }}>Industries</h4>
            {regularIndustries.slice(0, 6).map(ind => (
              <Link key={ind.id} href={`/industries/${ind.slug}`} className="text-sm transition-colors" style={{ color: 'rgba(255,255,255,0.55)' }}>
                {ind.name}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-sm uppercase tracking-widest mb-2" style={{ color: '#1A7FC1' }}>Contact</h4>
            <div className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
              <Mail className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#1A7FC1' }} />
              <a href="mailto:sales@boronrubbersindia.com" className="hover:text-white transition-colors">sales@boronrubbersindia.com</a>
            </div>
            <div className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
              <Phone className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#1A7FC1' }} />
              <a href="tel:+912782445049" className="hover:text-white transition-colors">+91 278 2445049</a>
            </div>
            <div className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#1A7FC1' }} />
              <span>E-36, Road 31/A,<br />BOL GIDC Estate, Sanand – II<br />Ahmedabad – 382170, Gujarat</span>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center text-sm" style={{ borderColor: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.3)' }}>
          <p>© 2026 Boron Rubbers India. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
